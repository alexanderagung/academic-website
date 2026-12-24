---
title: "Penelitian"
url: "/id/penelitian/"
---

Kegiatan penelitian tersusun dalam beberapa untai tematik yang saling menopang, bukan sebagai proyek-proyek terpisah. Metode komputasi yang dikembangkan pada satu konsep reaktor diuji ulang dan diperluas pada konsep berikutnya.

## Bidang keahlian

- Fisika reaktor dan neutronika
- Termohidrolika komputasional
- Kopling multifisika dan analisis keselamatan deterministik
- Kuantifikasi ketidakpastian dan analisis sensitivitas (UQ/SA), pemodelan *surrogate*
- Desain reaktor maju: PLTN terapung, SMR, mikroreaktor, reaktor ruang angkasa, MSR, HTR, reaktor hamparan terfluidisasi dan hamparan tetap
- Manajemen bahan bakar dalam teras dan optimasi
- Accident tolerant fuel (ATF) dan siklus bahan bakar thorium
- Instrumentasi neutron dan reaktor riset
- Regulasi, keselamatan dan keamanan nuklir

## Untai penelitian

### Reaktor nuklir terapung Gama-Float (2016 – sekarang)

Untai penelitian terpanjang dan paling terintegrasi. Untai ini berangkat dari kajian keselamatan dan keamanan PLTN terapung bersama BAPETEN (2016), lalu berkembang menjadi desain konseptual teras 150 MWt secara mandiri. Cakupannya meliputi desain perangkat bahan bakar dan teras, optimasi penempatan serta kadar racun dapat bakar gadolinia dengan algoritma genetika, analisis subkanal dan MDNBR pada kecelakaan hilang aliran, pengaruh kondisi *sea state* terhadap parameter termohidrolika, penambahan lapisan thorium untuk memperpanjang burnup, hingga propagasi ketidakpastian dari perangkat bahan bakar ke parameter keselamatan teras.

Gama-Float dapat diterapkan dalam dua varian: **di dalam kapal** yang ditambatkan di tepi pantai, dan **di platform spar** (anjungan lepas pantai).

{{< gambar src="/images/site/gama-float-varian.jpg" alt="Ilustrasi penampang dua varian Gama-Float: reaktor di dalam kapal (kiri) dan reaktor di bagian bawah platform spar yang ditambatkan dengan tali jangkar (kanan)" >}}Dua varian Gama-Float: di dalam kapal yang ditambatkan di tepi pantai (kiri) dan di platform spar, yaitu anjungan lepas pantai (kanan). Ilustrasi dibuat dengan AI.{{< /gambar >}}

Pendanaan: hibah PDUPT dan Penelitian Fundamental Kemendikbudristek serta pendanaan internal UGM.

{{< details summary="Keluarga reaktor GAMA (2019 – sekarang)" >}}

Pengembangan bersama beberapa konsep reaktor berdaya sangat kecil untuk kebutuhan khusus, yaitu GAMA microreactor, GAMA aqueous homogeneous reactor (GAMA-AHR) untuk produksi radioisotop, GAMA molten salt reactor (GAMA-MSR), GAMA-SHP untuk aplikasi luar angkasa, serta Indonesia Micro Reactor (IMR-13). Kontribusinya mencakup karakterisasi neutronik, analisis burnup, pemodelan dinamik, dan simulasi sistem, yang diterbitkan di *Nuclear Engineering and Design*, *Annals of Nuclear Energy*, dan *Heliyon*.

{{< /details >}}

{{< details summary="Accident tolerant fuel dan siklus bahan bakar thorium (2016 – sekarang)" >}}

Analisis keselamatan PWR berbahan bakar ATF pada kecelakaan hilang pendingin, parameter neutronik U₃Si₂-FeCrAl pada teras KLT-40S, reaktor air didih bermoderasi rendah berbahan bakar thorium, serta studi multifisika ATF dengan penambahan thorium untuk reaktor terapung. Sebagian pekerjaan ini dilakukan bersama kelompok riset Prof. Deokjung Lee (UNIST, Korea Selatan).

{{< /details >}}

{{< details summary="Optimasi manajemen bahan bakar dalam teras (2008 – sekarang)" >}}

Optimasi pola pemuatan bahan bakar dan penempatan racun dapat bakar, mulai dari algoritma genetika dan simulated annealing yang dikopel dengan SRAC/COREBN, quantum-inspired evolutionary algorithm dan polar bear optimization (teras berbasis BEAVRS), hingga NSGA-II yang dikopel dengan OpenMC untuk mikroreaktor hidrida.

{{< /details >}}

{{< details summary="Kopling multifisika, UQ/SA dan pemodelan surrogate (2009 – sekarang)" >}}

Untai metodologis yang menopang seluruh untai lainnya. Dimulai dari analisis ketidakpastian dan sensitivitas model terkopel teras PWR di Chalmers, berlanjut ke model terkopel PARCS/RELAP5 untuk Ringhals-3 dan Forsmark-2, dan kini diarahkan pada propagasi ketidakpastian serta model *surrogate* untuk desain teras Gama-Float. Koda: OpenMC, SCALE/POLARIS, MCNPX, Serpent, PARCS, RELAP5-3D, SUBCHANFLOW.

{{< /details >}}

{{< details summary="Analisis keselamatan deterministik PLTN komersial (2009 – 2014)" >}}

Analisis keselamatan independen atas Ringhals-3, Ringhals-4, dan Forsmark-2 pada kondisi peningkatan daya, didanai Strålsäkerhetsmyndigheten (badan pengawas Swedia). Termasuk validasi terhadap uji *load rejection* dan data TIP terukur, serta investigasi osilasi xenon pada Ringhals-3 bersama Ringhals AB.

{{< /details >}}

{{< details summary="Instrumentasi neutron dan Reaktor Kartini (2018 – sekarang)" >}}

Kalibrasi fission chamber untuk pengukuran fluks neutron luar teras, pemetaan fluks arah radial dan aksial dengan self-powered neutron detector, sistem pemantauan fluks berbasis ESP32, validasi model MCNPX, serta eksperimen sirkulasi alamiah pada teras Reaktor Kartini.

{{< /details >}}

{{< details summary="Dukungan regulasi, keamanan nuklir dan dekomisioning (2015 – sekarang)" >}}

Mitra teknis BAPETEN untuk klasifikasi SSK, peraturan desain teras reaktor daya, pengadaan dan komisioning SSK, dokumen desain rinci, serta review Laporan Analisis Keselamatan Reaktor Daya Non Komersial. Sejak 2024 terlibat dalam IAEA CRP T24009 mengenai inventarisasi aktivitas Reaktor TRIGA 2000 Bandung untuk perencanaan dekomisioning.

{{< /details >}}

## Perangkat komputasi

| Bidang | Koda dan metode |
|---|---|
| Monte Carlo | MCNP, MCNPX, Serpent, OpenMC, MCS |
| Deterministik / lattice | SCALE (POLARIS, TRITON, KENO), SRAC, CASMO, DORT, EVENT, NJOY |
| Simulator teras | SIMULATE, PARCS, COREBN |
| Termohidrolika sistem dan subkanal | RELAP5-3D, TRACE, SUBCHANFLOW, EUREKA |
| CFD dan multifisika | ANSYS Fluent, OpenFOAM, FLUIDITY; kopling Serpent/OpenFOAM dan PARCS/RELAP5 |
| Optimasi dan sains data | GA, SA, PSO, quantum-inspired EA, NSGA-II, polar bear optimization; model surrogate; Python |

## Hibah dan proyek terpilih

{{< details summary="Hibah terpilih (2015 – 2026)" >}}

| Tahun | Judul | Peran · Pendana |
|---|---|---|
| 2026 | Kuantifikasi Propagasi Ketidakpastian dari Perangkat Bahan Bakar ke Parameter Keselamatan Teras pada Reaktor Gama-Float | Peneliti Utama · UGM |
| 2025 | Pengembangan Desain Konseptual Teras Reaktor Nuklir Terapung Berbasis Accident Tolerant Fuel untuk Daerah Terpencil di Indonesia | Peneliti Utama · Penelitian Fundamental |
| 2025 | Analisis Burn-Up Bahan Bakar Reaktor Gama-Float dengan Penambahan Lapisan Thorium | Peneliti Utama · UGM |
| 2025 | SMR Technology Selection: A Multi-Criteria Decision Model — A Case Study in Indonesia | Peneliti · PT PLN |
| 2025 | Pelaksanaan Dekomisioning Reaktor Riset TRIGA 2000 Bandung | Peneliti · UGM – BRIN |
| 2024 | Studi Multifisika Accident Tolerant Fuel dengan Penambahan Thorium untuk Meningkatkan Keselamatan pada Reaktor Nuklir Terapung | Peneliti Utama · Penelitian Fundamental |
| 2024 | Bandung TRIGA 2000 Activity Inventories for Decommissioning Planning (IAEA CRP T24009) | Anggota Peneliti · BRIN – IAEA |
| 2023 | Kalibrasi dan Verifikasi Detektor Fission Chamber, Reaktor Kartini (2 judul) | Peneliti Utama · Penelitian Tesis Magister (PTM) |
| 2022–2024 | Pengembangan Reaktor Nuklir Terapung sebagai Wahana Pemenuhan Energi di Kawasan Terpencil | Peneliti Utama · PDUPT |
| 2022 | High-Level Safety Assessment of TMSR 500 Safety Design | Anggota Peneliti · ThorCon Power Indonesia |
| 2022 | Studi PLTN Berdaya Rendah untuk Indonesia | Anggota Peneliti · PT PLN |
| 2021 | Pemodelan Neutronika, Termal Hidraulika dan Desalinasi untuk PLTN SMR SMART 100 MWe | Anggota Peneliti · LPDP – BRIN |
| 2016 | Analisis Keselamatan Reaktor Air Tekan Berbahan Bakar ATF pada Kondisi Kecelakaan Hilang Pendingin | Peneliti Utama · UGM |

{{< /details >}}

{{< details summary="Proyek sebelumnya (2001 – 2014)" >}}

| Tahun | Judul | Peran · Pendana |
|---|---|---|
| 2013–2014 | Deterministic Safety Analysis of Forsmark-2 NPP at Uprated Power | Peneliti · Chalmers – SSM |
| 2012 | Investigation on Xenon Oscillation at Ringhals-3 | Peneliti · Chalmers – Ringhals AB |
| 2009–2012 | Deterministic Safety Analysis of Ringhals-3 and Ringhals-4 NPPs at Uprated Power | Peneliti · Chalmers – SSM |
| 2006–2009 | Neutronic and Thermalhydraulic Study of Fixed Bed Nuclear Reactor (IAEA CRP) | Peneliti Utama · UGM – UFRGS Brasil |
| 2001–2005 | Innovative Design of Nuclear Reactors: Fluidized Bed Nuclear Reactor | Research Assistant · TU Delft |

{{< /details >}}

Daftar lengkap memuat 78 kegiatan penelitian, pengembangan, pengkajian, dan penerapan sejak 1996.
