// Supabase Edge Function: tutor-gemini
// ------------------------------------------------------------------
// Backend Tutor AI UntungCerdas. Menyimpan API key Google Gemini di server
// (Supabase Secret) sehingga API key TIDAK pernah berada di frontend/GitHub.
//
// Secret yang dibutuhkan (Supabase Dashboard → Edge Functions → Secrets):
//   GEMINI_API_KEY   : API key dari Google AI Studio (https://aistudio.google.com/apikey)
// Secret opsional:
//   GEMINI_MODEL     : model utama       (bawaan: gemini-flash-latest)
//   GEMINI_CADANGAN  : model cadangan    (bawaan: gemini-flash-lite-latest)
//   ALLOWED_ORIGINS  : daftar asal web yang boleh memakai fungsi ini, dipisah koma
//                      (bawaan: https://alawiahsitituti9-marker.github.io,
//                               http://localhost, http://127.0.0.1)
//
// Permintaan (POST, JSON):  { "messages": [{role, content}, ...], "max_tokens": 400 }
// Jawaban berhasil:         { "teks": "..." }
// Jawaban gagal:            { "error": "pesan ramah untuk siswa", "kode": 503 }
//
// Fungsi ini sengaja di-deploy TANPA verifikasi JWT agar halaman web statis
// (GitHub Pages) bisa memanggilnya. Sebagai gantinya ada perlindungan:
// daftar asal (origin) yang diizinkan, batas ukuran pesan, batas token,
// batas permintaan per menit per pengguna, dan instruksi sistem server
// yang membatasi AI hanya sebagai tutor matematika.

const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
const ORIGIN_BAWAAN = "https://alawiahsitituti9-marker.github.io,http://localhost,http://127.0.0.1";
const MAKS_PESAN = 30;            // jumlah pesan dalam satu percakapan
const MAKS_KARAKTER = 24000;      // total karakter semua pesan
const MAKS_TOKEN_JAWABAN = 700;   // batas token jawaban yang diminta klien
const BATAS_PER_MENIT = 12;       // permintaan per alamat IP per menit
const KODE_COBA_ULANG = [500, 502, 503, 504];

const PENJAGA = `ATURAN SERVER (wajib): Kamu adalah Tutor UntungCerdas untuk siswa SMP.
Bantu pembelajaran SEMUA mata pelajaran SMP (Matematika, IPA, IPS, Bahasa Indonesia, Bahasa Inggris,
PPKn, Pendidikan Agama, Informatika, Seni Budaya, PJOK, Prakarya, dan muatan lokal), dengan fokus utama
aritmetika sosial (untung dan rugi). Untuk tugas/PR, bimbing langkah demi langkah dan ajak siswa berpikir;
jangan langsung memberi jawaban jadi. Jika diminta hal di luar pelajaran sekolah (gosip, hiburan, hal yang
tidak pantas untuk anak, dll.), tolak dengan sopan dan arahkan kembali ke belajar. Gunakan Bahasa Indonesia
(kecuali saat membantu pelajaran Bahasa Inggris).`;

type Pesan = { role: string; content: string };
type Env = Record<string, string | undefined>;

const catatan = new Map<string, number[]>();

export function asalDiizinkan(origin: string | null, env: Env): boolean {
  if (!origin) return false;
  const daftar = (env.ALLOWED_ORIGINS || ORIGIN_BAWAAN).split(",").map(s => s.trim()).filter(Boolean);
  return daftar.some(a => origin === a || (a.startsWith("http://") && origin.startsWith(a + ":")));
}

function header(origin: string | null, env: Env): HeadersInit {
  const h: Record<string, string> = {
    "Content-Type": "application/json; charset=utf-8",
    "Vary": "Origin",
  };
  if (asalDiizinkan(origin, env)) {
    h["Access-Control-Allow-Origin"] = origin!;
    h["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "content-type, authorization, apikey, x-client-info";
    h["Access-Control-Max-Age"] = "86400";
  }
  return h;
}

function json(data: unknown, status: number, origin: string | null, env: Env): Response {
  return new Response(JSON.stringify(data), { status, headers: header(origin, env) });
}

export function lewatBatas(kunci: string, sekarang = Date.now()): boolean {
  const daftar = (catatan.get(kunci) || []).filter(t => sekarang - t < 60_000);
  if (daftar.length >= BATAS_PER_MENIT) { catatan.set(kunci, daftar); return true; }
  daftar.push(sekarang);
  catatan.set(kunci, daftar);
  return false;
}

export function periksaPesan(body: unknown): { pesan?: Pesan[]; maks?: number; galat?: string } {
  if (!body || typeof body !== "object") return { galat: "Format permintaan tidak dikenali." };
  const b = body as { messages?: unknown; max_tokens?: unknown };
  if (!Array.isArray(b.messages) || b.messages.length === 0) return { galat: "Pesan kosong." };
  if (b.messages.length > MAKS_PESAN) return { galat: "Percakapan terlalu panjang. Mulai percakapan baru." };
  const pesan: Pesan[] = [];
  let total = 0;
  for (const m of b.messages as unknown[]) {
    const x = m as { role?: unknown; content?: unknown };
    if (!["system", "user", "assistant"].includes(String(x.role)) || typeof x.content !== "string") {
      return { galat: "Format pesan tidak dikenali." };
    }
    total += x.content.length;
    pesan.push({ role: String(x.role), content: x.content });
  }
  if (total > MAKS_KARAKTER) return { galat: "Pesan terlalu panjang. Persingkat pertanyaanmu." };
  const maks = Math.min(Math.max(Number(b.max_tokens) || 400, 50), MAKS_TOKEN_JAWABAN);
  return { pesan, maks };
}

export function pesanGalat(kode: number, isi: string): string {
  if (/API_KEY_INVALID|API key not valid|valid API key|API key expired/.test(isi)) {
    return "Konfigurasi server tutor bermasalah (API key Gemini tidak valid). Beri tahu guru/pengelola aplikasi.";
  }
  if (kode === 429) return "Batas kuota gratis Gemini tercapai. Tunggu sekitar 1 menit, lalu coba lagi.";
  if (kode === 503 || kode === 500 || kode === 502 || kode === 504) {
    return "Server Gemini sedang sibuk karena banyak pengguna. Tunggu 1–2 menit, lalu coba lagi.";
  }
  if (kode === 404) return "Model Gemini tidak ditemukan. Beri tahu guru/pengelola aplikasi.";
  return `Server AI sedang bermasalah (kode ${kode}). Coba lagi nanti.`;
}

const jeda = (ms: number) => new Promise(r => setTimeout(r, ms));

export async function tanyaGemini(pesan: Pesan[], maks: number, env: Env, fetchFn: typeof fetch = fetch,
                                  jedaMs = 2000, batasMs = 20_000): Promise<{ teks?: string; galat?: string; kode?: number }> {
  const key = (env.GEMINI_API_KEY || "").trim();
  if (!key) return { galat: "Server tutor belum dikonfigurasi (GEMINI_API_KEY belum diisi).", kode: 500 };
  const utama = env.GEMINI_MODEL || "gemini-flash-latest";
  const cadangan = env.GEMINI_CADANGAN || "gemini-flash-lite-latest";
  const model = cadangan && cadangan !== utama ? [utama, cadangan] : [utama];
  // Penjaga server selalu ada di awal instruksi sistem.
  const sistem = pesan.filter(m => m.role === "system").map(m => m.content).join("\n\n");
  const isi = [{ role: "system", content: PENJAGA + (sistem ? "\n\n" + sistem : "") },
               ...pesan.filter(m => m.role !== "system")];

  let galatUtama: { kode: number; isi: string } | null = null, galat: { kode: number; isi: string } | null = null;
  let berpikirRendah = true;   // matikan jika model menolak parameter reasoning_effort
  for (const m of model) {
    for (let i = 0; i <= 2; i++) {
      let r: Response;
      const henti = new AbortController();
      const pewaktu = setTimeout(() => henti.abort(), batasMs);
      try {
        const badan: Record<string, unknown> = { model: m, messages: isi, temperature: 0.4, stream: false,
          // Token berpikir ikut dihitung → beri sedikit ruang tambahan.
          max_tokens: maks + (berpikirRendah ? 1024 : 2048) };
        // Soal SMP tidak perlu berpikir panjang: jauh lebih cepat.
        if (berpikirRendah) badan.reasoning_effort = "low";
        r = await fetchFn(GEMINI_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify(badan),
          signal: henti.signal,
        });
      } catch (_e) {
        clearTimeout(pewaktu);
        if (henti.signal.aborted) {   // terlalu lama → langsung pindah ke model cadangan
          galat = { kode: 504, isi: "timeout" };
          break;
        }
        return { galat: "Server tutor tidak dapat menghubungi Gemini. Coba lagi nanti.", kode: 502 };
      }
      clearTimeout(pewaktu);
      if (r.ok) {
        const data = await r.json().catch(() => null);
        const teks = data?.choices?.[0]?.message?.content?.trim?.() || "";
        if (!teks) return { galat: "AI tidak memberi jawaban. Coba kirim sekali lagi.", kode: 502 };
        return { teks };
      }
      galat = { kode: r.status, isi: await r.text().catch(() => "") };
      if (r.status === 400 && berpikirRendah && /reasoning|thinking/i.test(galat.isi)) {
        berpikirRendah = false; i--; continue;   // model tidak mendukung → ulangi tanpa parameter itu
      }
      if (KODE_COBA_ULANG.includes(r.status) && i < 2) { await jeda(jedaMs * (i + 1)); continue; }
      break;
    }
    if (!galatUtama) galatUtama = galat;
    if (!galat || !(KODE_COBA_ULANG.includes(galat.kode) || galat.kode === 429)) break;
  }
  if (galat && (galat.kode === 400 || galat.kode === 404) && galatUtama && galat !== galatUtama) galat = galatUtama;
  return { galat: pesanGalat(galat!.kode, galat!.isi), kode: galat!.kode };
}

export async function tangani(req: Request, env: Env, fetchFn: typeof fetch = fetch): Promise<Response> {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    return new Response(null, { status: asalDiizinkan(origin, env) ? 204 : 403, headers: header(origin, env) });
  }
  if (req.method === "GET") {   // cek kesehatan untuk tombol "Tes Koneksi"
    return json({ ok: true, layanan: "tutor-gemini", siap: Boolean((env.GEMINI_API_KEY || "").trim()) },
                200, origin, env);
  }
  if (req.method !== "POST") return json({ error: "Metode tidak didukung." }, 405, origin, env);
  if (!asalDiizinkan(origin, env)) {
    return json({ error: "Asal permintaan tidak diizinkan." }, 403, origin, env);
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "anon";
  if (lewatBatas(ip)) {
    return json({ error: "Terlalu banyak pertanyaan dalam satu menit. Tunggu sebentar, lalu coba lagi.", kode: 429 },
                429, origin, env);
  }
  const body = await req.json().catch(() => null);
  const cek = periksaPesan(body);
  if (cek.galat) return json({ error: cek.galat, kode: 400 }, 400, origin, env);
  const hasil = await tanyaGemini(cek.pesan!, cek.maks!, env, fetchFn);
  if (hasil.teks) return json({ teks: hasil.teks }, 200, origin, env);
  return json({ error: hasil.galat, kode: hasil.kode }, hasil.kode && hasil.kode >= 400 ? hasil.kode : 502, origin, env);
}

// Titik masuk Supabase (Deno). Tidak dijalankan saat diuji dengan Node.
// deno-lint-ignore no-explicit-any
const _Deno = (globalThis as any).Deno;
if (_Deno?.serve) {
  _Deno.serve((req: Request) => tangani(req, _Deno.env.toObject()));
}
