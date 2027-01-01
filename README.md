# Padelz bot — starter

Starter PWA untuk aplikasi AI pribadi dengan tampilan hitam-hijau.

## Fitur versi awal
- Antarmuka chat responsif untuk HP.
- Menu Chat AI, ide banner, konsep promosi, dan analisis gambar.
- Pratinjau gambar yang dipilih.
- Mode demo dengan balasan lokal.
- Manifest dan service worker untuk instalasi PWA.

## Penting
Versi ini **belum terhubung ke model AI sungguhan**. Balasan masih berupa demo lokal. Untuk mengaktifkan AI sungguhan, buat backend/serverless function dan simpan API key sebagai secret di server. Jangan pernah menaruh API key di `app.js`, HTML, atau repositori publik.

## Cara mencoba di HP
1. Ekstrak ZIP.
2. Upload isi folder ke repositori GitHub.
3. Di Settings → Pages, aktifkan deployment dari branch `main` dan folder `/root`.
4. Buka URL GitHub Pages dari Chrome Android.
5. Pilih menu browser → **Tambahkan ke layar utama** atau **Install app**.

Untuk pengujian lokal, jalankan server statis dari komputer; membuka `index.html` langsung tidak mengaktifkan service worker.
