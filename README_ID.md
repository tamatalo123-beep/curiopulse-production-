# CurioPulse — Mobile Production Kit v2

Repository: https://github.com/tamatalo123-beep/curiopulse-production-

## Tujuan
Workflow produksi YouTube Shorts vertikal untuk audiens berbahasa Inggris, dengan pendekatan faceless, footage nyata yang relevan, grafis 2D di lingkungan 3D, dan karakter CUPULS sebagai pendamping kecil di frame.

## Mulai dari HP Android
1. Buka repository ini di GitHub.
2. Pilih **Code → Codespaces → Create codespace on main** (jika tersedia pada akun).
3. Tunggu instalasi selesai. Buka terminal Codespaces dan jalankan:
   `cd remotion-starter && npm run studio`
4. Remotion Studio berjalan pada port 3000.
5. Simpan footage berlisensi di `remotion-starter/public/assets/footage/`, audio di `audio/`, dan gambar di `images/`.

## Standar produksi
- Master: 1080×1920, 30 fps, durasi default 60 detik.
- Footage nyata diprioritaskan bila relevan dan legal digunakan.
- Jangan mengarang fakta, angka, kutipan, atau visual yang menyesatkan.
- Voiceover opsional; cerita harus tetap terbaca tanpa narasi.
- CUPULS tetap kecil dan tidak mendominasi frame. Gunakan master art yang sudah disetujui; placeholder di starter hanya untuk uji teknis.
- Catat sumber, lisensi, tanggal akses, dan batas penggunaan setiap aset.
- Jangan menerbitkan render template sebelum pemeriksaan fakta, hak penggunaan aset, audio, subtitle, dan kualitas akhir.

## Struktur
- `.agents/skills/curiopulse-production/SKILL.md`: panduan produksi.
- `templates/`: brief, fact-check, storyboard, aset, dan QC.
- `remotion-starter/`: proyek Remotion awal.
- `.devcontainer/`: konfigurasi Codespaces.

## Batasan
Kit ini adalah fondasi workflow, bukan generator otomatis footage atau pemeriksa lisensi. Aset nyata dan master karakter final harus disediakan secara terpisah.
