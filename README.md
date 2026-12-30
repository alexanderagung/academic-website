# Situs ilmunuklir.id

Situs akademik Alexander Agung, dibuat dengan [Hugo](https://gohugo.io).

## Mengubah isi

| Yang diubah | Berkas |
|---|---|
| Halaman bahasa Inggris | `content/en/*.md` |
| Halaman bahasa Indonesia | `content/id/*.md` |
| Kabar terbaru | `content/en/_index.md` dan `content/id/_index.md` |
| Beranda bahasa Jawa | `content/jv/_index.md`; gaya di `assets/jawa.css` |
| Daftar publikasi | `assets/data/publikasi.csv` (satu baris per publikasi) |
| Daftar bimbingan | `assets/data/bimbingan.csv` (satu baris per mahasiswa) |
| h-index, sitasi, skor SINTA | `data/metrik.yaml` |
| Tautan profil | `data/profil.yaml` |
| Ikon profil dan media sosial | `data/sosmed.yaml` |
| Artikel | `content/id/posts/*.md` |
| Pengalihan alamat WordPress lama | `assets/data/alamat-lama.csv` |
| Menu, foto profil, CV | `hugo.yaml` |

- Isian CSV yang mengandung koma harus diapit tanda kutip ganda.
- Jumlah publikasi di kartu beranda dihitung otomatis dari CSV. Jumlah bimbingan (145) di beranda dan halaman bimbingan ditulis manual; perbarui jika daftarnya bertambah.
- Gambar pratinjau artikel saat dibagikan: simpan JPG 1200×630 di `static/images/pratinjau/`, lalu isi `image: "images/pratinjau/nama.jpg"` di bagian atas artikel. Tanpa itu dipakai foto Balairung.
- Foto profil: simpan di `static/images/site/`, lalu isi `photo` di `hugo.yaml`.
- CV: simpan PDF di `static/dokumen/`, lalu isi `cv` di `hugo.yaml`.
- Rumus: tulis LaTeX di antara `$$ ... $$`, atau `\( ... \)` di dalam kalimat.

## Pratinjau

    cd ~/Sites/ilmunuklir
    hugo server

Buka http://localhost:1313. Tekan Ctrl+C untuk berhenti.

## Beranda bahasa Jawa

Hanya beranda yang berbahasa Jawa krama, ditulis dalam aksara Jawa dan Latin. Untuk menyembunyikannya, tambahkan `disabled: true` pada bahasa `jv` di `hugo.yaml`.

Fon `assets/fonts/ngayogyan.woff2` adalah nyk Ngayogyan New Italic 3.201 karya Apri Nugroho (https://aksaradinusantara.com/fonta/nyk-ngayogyan.font), diubah ke WOFF2 dengan tabel GSUB yang dilengkapi 6 bita di bagian akhir supaya pasangan terbentuk di peramban. Jika fon dihapus, halaman memakai fon aksara Jawa bawaan perangkat.

## Penerbitan

Setiap perubahan di cabang `main` diterbitkan otomatis ke GitHub Pages oleh `.github/workflows/hugo.yml`.
- Skripsi yang belum lulus: kolom terakhir `bimbingan.csv` berisi `berjalan`. Setelah lulus, kosongkan kolom itu, sesuaikan tahunnya, dan perbarui kalimat "masih berjalan" di halaman bimbingan (`content/id` dan `content/en/supervision.md`).
