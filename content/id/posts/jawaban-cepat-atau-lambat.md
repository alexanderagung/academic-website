---
title: "Cepat atau lambat? Ini jawabannya"
date: "2026-12-25T00:00:00+07:00"
group: "reak"
description: "Jawaban untuk pertanyaan terbuka tahun 2018: reaktor pembiak perlu neutron cepat atau lambat? Ternyata tergantung pada apa yang ingin dibiakkan."
image: "images/pratinjau/jawaban-cepat-atau-lambat.jpg"
url: "/posts/jawaban-cepat-atau-lambat/"
---

Pada tahun 2018 saya menutup tulisan [Cepat atau Lambat?](/posts/cepat-atau-lambat/) dengan sebuah pertanyaan terbuka: reaktor pembiak itu perlu spektrum neutron cepat atau lambat?

Kalau waktu itu Anda menjawab "cepat", Anda benar. Kalau Anda menjawab "lambat", Anda juga bisa benar. Loh, kok bisa? :)

Bisa, karena jawabannya tergantung pada **apa yang ingin kita biakkan**.

## Ingat-ingat dulu syaratnya

Reaktor pembiak menghasilkan bahan fisil baru yang jumlahnya sama dengan atau lebih banyak daripada yang dikonsumsi. Untuk itu, setiap neutron yang diserap oleh nuklida fisil harus menghasilkan lebih dari dua neutron baru. Satu neutron menjaga agar reaksi fisi berantai tetap berlangsung, satu lagi mengubah nuklida fertil menjadi nuklida fisil.

Banyaknya neutron yang dihasilkan per serapan ini dilambangkan dengan η. Jadi syaratnya adalah **η > 2**.

Mengapa harus lebih dari dua, dan tidak cukup sama dengan dua? Karena neutron tidak semuanya bisa dimanfaatkan. Ada yang bocor keluar dari teras. Ada pula yang diserap oleh pendingin, material struktur, batang kendali dan hasil fisi. Kelebihan di atas dua itulah modal kita untuk menutup semua kehilangan ini. Kalau modalnya tipis, desain reaktornya harus sangat hemat neutron.

## Mari kita baca grafiknya

Ini grafik terakhir di tulisan yang lama. Garis biru adalah U-233, garis hijau adalah Pu-239.

{{< gambar src="/images/posts/2020/02/neutron-yield-per-absorption.jpg" alt="Grafik η terhadap energi neutron untuk U-233 dan Pu-239. Garis U-233 berada di sekitar 2,3 pada energi rendah, sedangkan garis Pu-239 turun sampai sekitar 1,7 di dekat 0,3 eV dan naik di atas 2,4 pada energi di atas 100 keV" >}}Nilai η sebagai fungsi dari energi neutron{{< /gambar >}}

Sekarang kita bandingkan kedua ujungnya. Neutron lambat, atau neutron termal, energinya hanya beberapa perseratus sampai beberapa persepuluh eV. Neutron di dalam reaktor cepat energinya kebanyakan puluhan sampai ratusan keV, jadi bisa jutaan kali lebih tinggi.

**Pu-239 (dibiakkan dari U-238)**
Pada energi 0,0253 eV nilai η adalah 2,12 [1]. Lebih dari dua, bukan? Akan tetapi jangan senang dulu. Perhatikan lembah pada garis hijau. Ketika energinya naik sedikit saja, η turun, sampai sekitar 1,7 di dekat 0,3 eV. Di sekitar energi ini, peluang Pu-239 untuk menangkap neutron tanpa membelah menjadi lebih besar.

Padahal air di dalam PLTN itu panas, sekitar 300 °C, sehingga neutron termalnya ikut lebih berenergi dan sebagian masuk ke lembah tersebut. Kalau dirata-ratakan pada spektrum reaktor termal, hanya sekitar 63% serapan di Pu-239 yang berakhir dengan fisi [2]. Kita kalikan dengan 2,88 neutron per fisi, dan hasilnya sekitar 1,8. Syaratnya tidak terpenuhi.

Lain ceritanya di sebelah kanan grafik. Pada energi 200 keV nilai η sekitar 2,6 dan terus naik. Modalnya cukup besar.

**U-233 (dibiakkan dari Th-232)**
Di luar daerah tengah yang naik turun tajam, garis biru lebih datar. Pada energi 0,0253 eV nilai η adalah 2,29 [1], dan pada 200 keV sekitar 2,30. Hampir tidak ada bedanya! Lembahnya di daerah termal juga dangkal, hanya turun sampai sekitar 2,2. Dengan kata lain, U-233 memenuhi syarat baik itu dengan neutron lambat maupun dengan neutron cepat.

Kalau nilai-nilai tersebut kita susun menjadi neraca neutron, hasilnya seperti ini.

{{< gambar src="/images/diagram/neraca-neutron.svg" alt="Neraca neutron per serapan. U-233 pada 0,0253 eV: sisa 0,29 di atas dua. U-233 pada 200 keV: sisa 0,30. Pu-239 pada 0,0253 eV: sisa 0,12. Pu-239 dirata-ratakan di reaktor termal: kurang 0,19. Pu-239 pada 200 keV: sisa 0,59." >}}Ke mana neutron yang dihasilkan dari setiap serapan? Nilai pada 0,0253 eV dihitung dari [1], nilai pada 200 keV dibaca dari grafik di atas, dan nilai rata-rata di reaktor termal diperkirakan dari peluang fisi 63% [2]{{< /gambar >}}

## Jadi, jawabannya?

| Siklus bahan bakar | Neutron lambat | Neutron cepat |
|---|---|---|
| U-238 → Pu-239 | Tidak bisa di reaktor air ringan [3] | **Bisa, dan inilah pilihannya** |
| Th-232 → U-233 | **Bisa, akan tetapi modalnya tipis** | Bisa |

Untuk siklus uranium-plutonium, jawabannya adalah **cepat**. Itulah mengapa reaktor pembiaknya disebut *fast breeder reactor*, dan mengapa pendinginnya kebanyakan natrium cair. Air tidak dipakai karena air memperlambat neutron.

Reaktor cepat juga mendapatkan bonus. U-238 yang biasanya hanya menangkap neutron bisa ikut membelah kalau neutronnya cukup cepat, yaitu di atas sekitar 1 MeV. Ada tambahan neutron dari sini.

Untuk siklus thorium-uranium, **lambat pun bisa**. Di antara nuklida fisil yang umum dipakai, hanya U-233 yang memberikan peluang ini. Bagaimana dengan U-235? Nilai η termalnya sekitar 2,07 [1], terlalu tipis untuk menutup kehilangan neutron.

## Apakah sudah pernah dibuktikan?

Sudah, dua-duanya.

**Pembiak cepat: Phénix, Perancis**
Reaktor berpendingin natrium ini beroperasi dari tahun 1973 sampai dengan 2009. Rasio pembiakannya direncanakan 1,13, dan hasil pengukuran menunjukkan nilai sekitar 1,16 [2]. Artinya, untuk setiap 100 bagian bahan fisil yang dikonsumsi, dihasilkan 116 bagian yang baru. Sebagai pembanding, di reaktor biasa nilainya sekitar 0,6 [2].

**Pembiak termal: Shippingport, Amerika Serikat**
Yang ini mungkin lebih mengejutkan, karena reaktornya adalah reaktor *air ringan*. PLTN Shippingport di Pennsylvania diisi dengan teras thorium dan U-233, lalu dioperasikan selama lima tahun sejak 1977. Setelah itu 524 batang bahan bakarnya dipilih secara acak dan diukur isi bahan fisilnya.

{{< gambar src="/images/commons/shippingport-1956.jpg" alt="Bejana reaktor berukuran besar digantung di dalam gedung, dikelilingi para pekerja bertopi proyek" >}}Bejana reaktor PLTN Shippingport ketika dipasang pada 10 Oktober 1956, sekitar dua puluh tahun sebelum diisi dengan teras thorium. Foto: [U.S. NRC / Library of Congress](https://commons.wikimedia.org/wiki/File:Shippingport_Atomic_Power_Station_-_Oct._10,_1956_(14492222700).jpg), domain publik{{< /gambar >}}

Hasilnya, isi bahan fisil di teras naik dari 501,02 kg menjadi 507,98 kg, atau bertambah 1,39% dengan ketidakpastian 0,14% [4]. Reaktornya menghasilkan listrik selama lima tahun, dan bahan bakarnya justru bertambah. *Beautiful, isn't it?* :D

Akan tetapi lihat juga angkanya. Hanya 1,39%, setelah lima tahun. Untuk mendapatkan yang sedikit itu pun perancangnya harus berhemat. Reaktivitas tidak dikendalikan dengan batang kendali, karena batang kendali membuang-buang neutron. Sebagai gantinya, sebagian bahan bakarnya yang digerakkan naik turun [4]. Kelihatan bukan, apa artinya modal yang tipis?

## Kalau begitu, mengapa tidak semua memakai thorium?

Pertanyaan yang bagus. Ada beberapa hal yang membuatnya tidak semudah kelihatannya.

1. **U-233 tidak ada di alam.** Untuk memulai siklusnya kita memerlukan bahan fisil lain terlebih dahulu, misalnya U-235 atau plutonium.
2. **Ada "ruang tunggu" yang lama.** Th-232 yang menangkap neutron berubah dulu menjadi Pa-233, dan baru menjadi U-233 dengan waktu paro sekitar 27 hari [5]. Selama menunggu, Pa-233 bisa menangkap neutron. Kalau itu terjadi, kita rugi dua kali: neutronnya hilang, calon U-233-nya juga hilang.
3. **Bahan bakar bekasnya sulit ditangani.** U-233 selalu disertai sedikit U-232, yang anak luruhnya memancarkan sinar gamma berenergi tinggi [5]. Proses olah ulangnya memerlukan perisai yang tebal dan peralatan yang dikendalikan dari jauh.

Persoalan nomor dua melahirkan gagasan yang menarik. Bagaimana kalau bahan bakarnya dibuat cair, sehingga Pa-233 bisa dikeluarkan dari teras sambil reaktornya tetap beroperasi? Inilah salah satu ide di balik *Molten Salt Breeder Reactor* (MSBR) yang dirancang oleh Oak Ridge National Laboratory. Rasio pembiakan rancangannya 1,06, dan waktu yang diperlukan untuk melipatgandakan bahan fisilnya sekitar 21 tahun [6]. Reaktor ini tidak pernah dibangun, akan tetapi gagasannya masih hidup sampai sekarang.

## Bagaimana perkembangannya saat ini?

Kedua jalur masih dikejar.

Di jalur cepat, reaktor pembiak prototipe India (PFBR, 500 MWe) di Kalpakkam mencapai kritikalitas untuk pertama kalinya pada bulan April 2026 [7].

Di jalur thorium, reaktor garam cair eksperimental TMSR-LF1 di Tiongkok mengumumkan keberhasilan konversi thorium menjadi uranium pada bulan November 2025 [8]. Perlu dicatat bahwa ini adalah **konversi**, belum pembiakan. Rasio konversinya hanya sekitar 0,1 [8], masih jauh dari 1. Kalau suatu saat Anda membaca berita tentang reaktor thorium, coba cari angka yang satu ini.

## Kembali ke pertanyaan untuk para desainer

Di tulisan yang lama saya agak mengomel tentang mahasiswa yang meneliti reaktor pembiak, akan tetapi kebingungan ketika ditanya cepat atau lambat. Sekarang tampak bahwa pertanyaannya memang tidak bisa dijawab dengan satu kata. Urutan berpikirnya kira-kira begini:

1. Tentukan dulu siklus bahan bakarnya: U-238/Pu-239 atau Th-232/U-233?
2. Lihat nilai η pada spektrum neutron yang direncanakan. Jangan hanya melihat satu titik di 0,0253 eV.
3. Hitung modalnya, yaitu η − 2, lalu periksa apakah cukup untuk menutup semua kehilangan neutron.

Baru setelah itu kita memilih pendingin, moderator, dan bentuk terasnya.

Nah, sekarang giliran saya yang bertanya lagi. Misalkan Anda diminta merancang reaktor pembiak dengan siklus Th-232/U-233. **Spektrum neutron mana yang akan Anda pilih, lambat atau cepat?** Apa alasannya?

Sebagai petunjuk, nilai η-nya hampir sama, jadi alasannya harus dicari di tempat lain. Misalnya, berapa banyak bahan fisil yang diperlukan di dalam teras, seberapa banyak neutron yang hilang karena diserap oleh Pa-233 dan hasil fisi, serta pendingin dan moderator apa yang bisa dipakai. Silakan [kirimkan jawaban Anda](/id/kontak/). Kali ini saya usahakan pembahasannya tidak menunggu delapan tahun.

Referensi:

1. [IAEA Neutron Data Standards 2017, tabel konstanta neutron termal](https://www-nds.iaea.org/standards/std2017/Standards2017_TNC.txt). Nilai η dihitung dari ν dan tampang lintang fisi serta tangkapan di tabel tersebut
2. [World Nuclear Association, "Fast Neutron Reactors"](https://world-nuclear.org/information-library/current-and-future-generation/fast-neutron-reactors)
3. [*Water Cooled Breeder Program Summary Report*, WAPD-TM-1600, Bettis Atomic Power Laboratory, 1987](https://www.osti.gov/biblio/6957197)
4. [*Proof of Breeding in the Light Water Breeder Reactor*, WAPD-TM-1612, Bettis Atomic Power Laboratory, 1987](https://www.osti.gov/biblio/5561162)
5. [World Nuclear Association, "Thorium"](https://world-nuclear.org/information-library/current-and-future-generation/thorium)
6. [*Conceptual Design Study of a Single-Fluid Molten-Salt Breeder Reactor*, ORNL-4541, Oak Ridge National Laboratory, 1971](https://www.osti.gov/biblio/4030941)
7. [NucNet, "India Hails 'Defining Step' In Nuclear Programme As Fast Breeder Reactor Reaches First Criticality", 8 April 2026](https://www.nucnet.org/news/india-hails-defining-step-in-nuclear-programme-as-fast-breeder-reactor-reaches-first-criticality-4-3-2026)
8. [World Nuclear News, "Chinese molten salt reactor achieves conversion of thorium-uranium fuel", 4 November 2025](https://world-nuclear-news.org/articles/chinese-msr-achieves-conversion-of-thorium-uranium-fuel)
