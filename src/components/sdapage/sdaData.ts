export interface SDAItemProps {
  id: string;
  name: string;
  description: string;
  content: string;
  imageUrl: string;
}

export const dummySDA: SDAItemProps[] = [
  {
    id: "perikanan-laut",
    name: "Perikanan Laut",
    description: "Potensi besar hasil laut seperti ikan, udang, dan rumput laut.",
    content: "Perikanan laut di wilayah ini merupakan salah satu sektor andalan yang menopang perekonomian masyarakat pesisir. Berbagai hasil laut memiliki kualitas ekspor yang tinggi. Nelayan lokal juga mulai menerapkan praktik penangkapan berkelanjutan untuk menjaga ketersediaan biota laut di masa depan.",
    imageUrl: "/images/sda1.jpg",
  },
  {
    id: "hutan-mangrove",
    name: "Hutan Mangrove",
    description: "Ekosistem penting untuk perlindungan pesisir dan habitat biota.",
    content: "Hutan mangrove berfungsi sebagai sabuk hijau pelindung pantai dari ancaman abrasi akibat gelombang laut. Além dari itu, kawasan ini menjadi habitat alami bagi berbagai jenis udang, kepiting, dan ikan kecil. Upaya pelestarian mangrove terus ditingkatkan menjadi salah satu destinasi ekowisata yang menarik bagi pengunjung.",
    imageUrl: "/images/sda2.jpg",
  },
  {
    id: "kelapa-sawit",
    name: "Kelapa Sawit",
    description: "Sumber ekonomi dari hasil perkebunan masyarakat.",
    content: "Perkebunan kelapa sawit telah menjadi salah satu pilar ekonomi yang signifikan. Masyarakat mengelola lahan dengan produktivitas tinggi, didukung oleh praktik pertanian modern dan pemasaran yang lebih terintegrasi. Hal ini membuka banyak lapangan kerja dan meningkatkan tingkat kesejahteraan petani lokal.",
    imageUrl: "/images/sda3.jpg",
  },
  {
    id: "tambak-garam",
    name: "Tambak Garam",
    description: "Produksi garam rakyat di wilayah pesisir.",
    content: "Memanfaatkan potensi pesisir yang cukup luas, masyarakat mengembangkan tambak garam rakyat yang menghasilkan kristal garam berkualitas. Proses penguapan secara tradisional dan dikombinasikan dengan sentuhan teknologi sederhana membuat produksi lebih optimal dan mampu memenuhi kebutuhan daerah sekitar.",
    imageUrl: "/images/sda4.jpg",
  },
  {
    id: "sumber-air-bersih",
    name: "Sumber Air Bersih",
    description: "Mata air alami yang menjadi sumber kehidupan warga.",
    content: "Keberadaan mata air alami yang mengalir sepanjang tahun menjamin ketersediaan air bersih bagi warga, baik untuk air minum maupun kebutuhan irigasi lahan pertanian di sekitarnya. Pengelolaan sumber air bersih ini dilakukan secara gotong-royong untuk menjaga kualitas air dan melestarikan wilayah serapannya.",
    imageUrl: "/images/sda5.jpg",
  },
  {
    id: "perkebunan-cokelat",
    name: "Perkebunan Cokelat",
    description: "Kakao unggulan yang dikembangkan secara berkelanjutan.",
    content: "Biji kakao atau cokelat dari wilayah ini memiliki cita rasa khas yang cukup diminati pasar. Perkebunan dikelola dengan pendekatan organik dan berkelanjutan, yang meminimalisasi penggunaan bahan kimia buatan. Hal ini meningkatkan nilai jual panen serta menjaga kualitas kesuburan tanahnya.",
    imageUrl: "/images/sda6.jpg",
  },
  {
    id: "tanah-subur",
    name: "Tanah Subur",
    description: "Lahan pertanian produktif untuk padi dan sayuran.",
    content: "Lapisan tanah atas yang kaya akan unsur hara sangat cocok ditanami berbagai jenis komoditi, termasuk padi, jagung, dan aneka ragam sayuran hortikultura. Rotasi tanaman diterapkan secara konsisten oleh petani untuk mempertahankan produktivitas tanah sekaligus menghindari serangan hama secara alami.",
    imageUrl: "/images/sda7.jpg",
  },
  {
    id: "ekowisata-alam",
    name: "Ekowisata Alam",
    description: "Destinasi wisata alam yang mendukung konservasi.",
    content: "Pesona alam di sekitar wilayah ini tak hanya dinikmati oleh warga lokal, namun mulai dikembangkan sebagai destinasi ekowisata. Wisatawan dapat menikmati keindahan alam, belajar mengenai keanekaragaman hayati, serta berkontribusi langsung pada ekonomi warga tanpa merusak kelestarian lingkungan.",
    imageUrl: "/images/sda8.jpg",
  },
];
