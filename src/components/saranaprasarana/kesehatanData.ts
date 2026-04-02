export interface BeritaKesehatanProps {
  id: string;
  judul: string;
  ringkasan: string;
  tanggal: string;
  konten: string;
  gambar?: string;
}

export const beritaKesehatan: BeritaKesehatanProps[] = [
  {
    id: "imunisasi-dasar",
    judul: "Pentingnya Imunisasi Dasar pada Anak",
    ringkasan: "Imunisasi lengkap dapat mencegah berbagai penyakit berbahaya pada tahap emas pertumbuhan anak. Ketahui jadwal lengkap imunisasi dasar bagi balita Anda.",
    tanggal: "12 Oktober 2023",
    konten: "Imunisasi adalah salah satu bentuk pencegahan penyakit yang paling efektif. Melalui imunisasi, tubuh anak diajarkan untuk mengenali dan melawan berbagai virus dan bakteri berbahaya, seperti campak, polio, hepatitis B, difteri, pertusis, tetanus, dan rubella. Imunisasi membentuk sistem kekebalan tubuh yang kuat sehingga apabila di masa depan anak terpapar kuman tersebut, tubuhnya sudah siap melawan sebelum jatuh sakit. Kepatuhan terhadap jadwal imunisasi dasar yang direkomendasikan Ikatan Dokter Anak Indonesia (IDAI) dan puskesmas setempat merupakan kewajiban orang tua dalam menjamin tumbuh kembang anak secara optimal.",
  },
  {
    id: "pencegahan-stunting",
    judul: "Cara Mencegah Stunting Sejak Masa Kehamilan",
    ringkasan: "Nutrisi yang baik pada 1000 hari pertama kehidupan sangat krusial. Perhatikan asupan gizi ibu hamil untuk secara efektif mencegah potensi stunting.",
    tanggal: "5 November 2023",
    konten: "Stunting atau gangguan pertumbuhan akibat gizi buruk pada anak-anak dapat berdampak seumur hidup, mulai dari tingkat kecerdasan yang kurang maksimal hingga rentan terhadap penyakit kronis. Pencegahan stunting tidak dimulai ketika anak lahir, melainkan sejak bayi masih berada di dalam kandungan. Seribu (1000) Hari Pertama Kehidupan (HPK) merupakan kunci utama. Ibu hamil disarankan untuk rajin mengonsumsi Makanan Pendamping Ibu Hamil, sayur-sayuran, protein berkualitas tinggi, serta suplemen zat besi dan asam folat. Selalu pantau pertumbuhan berat dan panjang lahir melalui Posyandu terdekat.",
  },
  {
    id: "penerapan-phbs",
    judul: "Penerapan Pola Hidup Bersih dan Sehat (PHBS)",
    ringkasan: "Langkah kecil dari rumah tangga seperti mencuci tangan pakai air mengalir dan sabun bisa menurunkan risiko penyakit menular secara drastis.",
    tanggal: "20 Desember 2023",
    konten: "Pilih sehat dengan menerapkan gaya hidup bersih. Pola Hidup Bersih dan Sehat (PHBS) tatanan rumah tangga memiliki beberapa indikator utama: mencuci tangan dengan air mengalir dan sabun, memberantas jentik nyamuk rumah melalui prinsip 3M Plus, meminimalisasi paparan asap rokok dalam ruangan tertutup, dan mengonsumsi buah serta sayur setiap hari. Kebiasan kecil ini apabila dilakukan secara bersama-sama dalam satu kawasan desa akan membentuk herd-immunity alami yang dapat mengerem laju penularan penyakit endemik, semisal demam berdarah dan tifus endemik.",
  }
];
