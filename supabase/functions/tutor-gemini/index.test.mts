import { tangani, tanyaGemini, periksaPesan, asalDiizinkan, lewatBatas } from "./index.ts";
const env = { GEMINI_API_KEY: "kunci-server" };
const ORIGIN = "https://alawiahsitituti9-marker.github.io";
let hasil = [], ok = (nama, kondisi) => hasil.push((kondisi ? "LULUS " : "GAGAL ") + nama);
const gemini = (urutan) => { const dicoba = []; const f = async (url, init) => {
  const b = JSON.parse(init.body); dicoba.push(b.model);
  const kode = urutan.shift() ?? 200;
  if (kode !== 200) return new Response('{"error":{"message":"The model is overloaded."}}', { status: kode });
  ok("key dikirim hanya dari server", init.headers.Authorization === "Bearer kunci-server");
  ok("penjaga server di instruksi sistem", b.messages[0].role === "system" && b.messages[0].content.includes("ATURAN SERVER"));
  return new Response(JSON.stringify({ choices: [{ message: { content: " Halo dari " + b.model + " " } }] }), { status: 200 });
}; f.dicoba = dicoba; return f; };
const minta = (body, origin = ORIGIN, ip = "1.1.1.1") => new Request("https://x.supabase.co/functions/v1/tutor-gemini",
  { method: "POST", headers: { origin, "content-type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(body) });
const pesan = { messages: [{ role: "system", content: "Kamu tutor." }, { role: "user", content: "20% dari 50.000?" }] };

// 1. berhasil
let r = await tangani(minta(pesan), env, gemini([200])); let j = await r.json();
ok("berhasil 200 + teks", r.status === 200 && j.teks === "Halo dari gemini-flash-latest");
ok("CORS untuk github.io", r.headers.get("access-control-allow-origin") === ORIGIN);
// 2. origin asing ditolak
r = await tangani(minta(pesan, "https://situs-lain.com", "2.2.2.2"), env, gemini([200]));
ok("origin asing ditolak 403", r.status === 403 && !r.headers.get("access-control-allow-origin"));
ok("localhost:8000 diizinkan", asalDiizinkan("http://localhost:8000", env) && !asalDiizinkan("http://localhost.evil.com", env));
// 3. preflight & cek kesehatan
r = await tangani(new Request("https://x/f", { method: "OPTIONS", headers: { origin: ORIGIN } }), env);
ok("preflight 204", r.status === 204);
r = await tangani(new Request("https://x/f", { method: "GET", headers: { origin: ORIGIN } }), env); j = await r.json();
ok("GET kesehatan siap=true tanpa membocorkan key", j.siap === true && !JSON.stringify(j).includes("kunci-server"));
// 4. sibuk -> coba ulang -> cadangan (jeda 0 lewat tanyaGemini langsung)
let f = gemini([503, 503, 503, 200]); let h = await tanyaGemini(pesan.messages, 300, env, f, 0);
ok("503 x3 lalu model cadangan", h.teks === "Halo dari gemini-flash-lite-latest" && f.dicoba.join() === "gemini-flash-latest,gemini-flash-latest,gemini-flash-latest,gemini-flash-lite-latest");
f = gemini([429, 200]); h = await tanyaGemini(pesan.messages, 300, env, f, 0);
ok("429 langsung ke cadangan", h.teks?.includes("lite") && f.dicoba.length === 2);
// 5. key server salah tidak dicoba ulang
const salah = async () => new Response('[{"error":{"message":"Please pass a valid API key"}}]', { status: 400 });
h = await tanyaGemini(pesan.messages, 300, env, salah, 0);
ok("key server salah -> pesan untuk guru", h.galat.includes("API key Gemini tidak valid") && h.kode === 400);
// 6. tanpa key
h = await tanyaGemini(pesan.messages, 300, {}, salah, 0);
ok("GEMINI_API_KEY kosong", h.galat.includes("belum dikonfigurasi"));
// 7. validasi input
ok("pesan kosong ditolak", !!periksaPesan({ messages: [] }).galat);
ok("role aneh ditolak", !!periksaPesan({ messages: [{ role: "hacker", content: "x" }] }).galat);
ok("pesan terlalu panjang ditolak", !!periksaPesan({ messages: [{ role: "user", content: "x".repeat(30000) }] }).galat);
ok("max_tokens dibatasi 700", periksaPesan({ ...pesan, max_tokens: 99999 }).maks === 700);
// 8. respons kosong
const kosong = async () => new Response(JSON.stringify({ choices: [{ message: { content: "" } }] }), { status: 200 });
h = await tanyaGemini(pesan.messages, 300, env, kosong, 0);
ok("respons kosong ditangani", h.galat.includes("tidak memberi jawaban"));
// 9. batas per menit
let terblok = false; for (let i = 0; i < 13; i++) terblok = lewatBatas("9.9.9.9", 1000 + i);
ok("batas 12 permintaan per menit", terblok && !lewatBatas("9.9.9.9", 1000 + 61000));
console.log(hasil.join("\n")); console.log(hasil.every(x => x.startsWith("LULUS")) ? "SEMUA LULUS" : "ADA YANG GAGAL");

