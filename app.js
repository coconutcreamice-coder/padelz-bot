const $ = (s) => document.querySelector(s);
const messages = $("#messages"), welcome = $("#welcome"), input = $("#promptInput");
let selectedImage = null;
let mode = "chat";

const demoReply = (prompt) => {
  const p = prompt.toLowerCase();
  if (selectedImage) return "Gambar sudah terpilih. Pada versi awal ini, Padelz bot belum terhubung ke model vision untuk membaca isi gambar. Setelah backend AI dipasang, fitur analisis gambar bisa menilai komposisi, warna, keterbacaan teks, dan saran perbaikannya.";
  if (p.includes("banner") || mode === "banner") return "Berikut arah konsep banner yang bisa dikembangkan:\n\n1. Headline utama: gunakan kalimat singkat dan mudah terbaca dari jauh.\n2. Visual utama: tampilkan produk atau layanan sebagai fokus.\n3. Hierarki: headline paling besar, penawaran kedua, kontak terakhir.\n4. Warna: gunakan kontras kuat dan batasi palet agar desain tetap rapi.\n\nKirim ukuran banner, tujuan promosi, dan teks wajib agar konsepnya bisa dibuat lebih spesifik.";
  if (p.includes("promosi") || p.includes("iklan") || mode === "promo") return "Untuk konsep promosi, mulai dari tiga hal: siapa audiensnya, apa manfaat utama produk, dan tindakan apa yang diharapkan setelah melihat iklan. Saya bisa menyusun hook, naskah, storyboard, dan CTA setelah detail produk diberikan.";
  return "Saya Padelz bot, asisten AI pribadi dengan gaya profesional, analitis, dan tegas.\n\nSaat ini saya berjalan dalam mode demo, jadi balasan ini menggunakan aturan lokal, bukan model AI online. Kita sudah menyiapkan antarmuka chat, pilihan ide banner, konsep promosi, dan pemilihan gambar.\n\nLangkah berikutnya adalah memasang backend yang aman untuk menghubungkan model AI sungguhan. Jangan masukkan API key ke kode browser.";
};

function addMessage(text, who="bot") {
  welcome.classList.add("hidden");
  const row = document.createElement("div");
  row.className = `message ${who}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = who === "bot" ? "P" : "U";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.append(avatar, bubble);
  messages.append(row);
  window.scrollTo({top: document.body.scrollHeight, behavior:"smooth"});
}
async function send(text) {
  const value = (text || input.value).trim();
  if (!value && !selectedImage) return;

  const shown = selectedImage
    ? value || "Tolong analisis gambar ini."
    : value;

  addMessage(shown, "user");
  input.value = "";
  input.style.height = "auto";

  try {
    const response = await fetch(
      "https://padelz-bot-api.coconutcreamice.workers.dev/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: shown })
      }
    );

    if (!response.ok) {
      throw new Error("Backend tidak merespons");
    }

    const data = await response.json();
    addMessage(
      data.message || "Backend berhasil dihubungi!",
      "bot"
    );
  } catch (error) {
    addMessage(
      "Koneksi backend gagal. Periksa koneksi internet dan Worker.",
      "bot"
    );
  }

  selectedImage = null;
  $("#attachmentPreview").hidden = true;
  $("#attachmentPreview").innerHTML = "";
}
$("#chatForm").addEventListener("submit", e => { e.preventDefault(); send(); });
input.addEventListener("input", () => { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight,130)+"px"; });
document.querySelectorAll(".quick-card").forEach(b => b.addEventListener("click", () => send(b.dataset.prompt)));
$("#newChat").addEventListener("click", () => { messages.innerHTML=""; welcome.classList.remove("hidden"); input.focus(); $("#sidebar").classList.remove("open"); });
$("#clearChat").addEventListener("click", () => { messages.innerHTML=""; welcome.classList.remove("hidden"); });
$("#menuBtn").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
document.querySelectorAll(".side-link").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".side-link").forEach(x=>x.classList.remove("active"));
  b.classList.add("active"); mode=b.dataset.mode;
  const names={chat:"Chat AI",banner:"Ide desain banner",promo:"Konsep promosi",image:"Analisis gambar"};
  $("#modeTitle").textContent=names[mode];
  $("#sidebar").classList.remove("open");
  if(mode==="banner") input.placeholder="Ceritakan banner yang ingin dibuat...";
  else if(mode==="promo") input.placeholder="Produk atau promosi apa yang ingin dikembangkan?";
  else if(mode==="image") input.placeholder="Pilih gambar lalu tulis yang ingin dianalisis...";
  else input.placeholder="Tulis pesan untuk Padelz bot...";
}));
$("#imageInput").addEventListener("change", e => {
  const file=e.target.files[0]; if(!file) return;
  selectedImage=file;
  const url=URL.createObjectURL(file);
  const preview=$("#attachmentPreview"); preview.hidden=false;
  preview.innerHTML="";
  const img=document.createElement("img"); img.src=url; img.alt="Pratinjau gambar";
  const label=document.createElement("span"); label.textContent=file.name;
  preview.append(img,label);
});
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
