import { notFound } from "next/navigation";
import Link from "next/link";
import { beritaKesehatan } from "../../../components/saranaprasarana/kesehatanData";

export default function EdukasiKesehatanDetail({ params }: { params: { id: string } }) {
  const berita = beritaKesehatan.find((item) => item.id === params.id);

  if (!berita) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-[120px] md:pt-[150px] pb-20 px-4 md:px-10 flex flex-col items-center">
      <div className="w-full max-w-4xl flex justify-start mb-6">
        <Link href="/kesehatan">
          <button className="px-5 py-2 lg:px-6 lg:py-2.5 bg-gray-200 text-green-900 font-bold rounded-xl hover:bg-gray-300 transition shadow-sm font-montserrat flex items-center gap-x-2 text-sm lg:text-base">
            &larr; Kembali ke Kesehatan
          </button>
        </Link>
      </div>

      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header/Thumbnail Area */}
        <div className="w-full h-48 md:h-64 bg-blue-50 flex flex-col items-center justify-center border-b border-gray-100">
          <span className="text-7xl mb-2">📰</span>
          <p className="font-montserrat font-medium text-gray-500">Artikel Edukasi</p>
        </div>

        <div className="p-8 md:p-12">
          <p className="text-sm font-semibold text-green-700 font-montserrat mb-3">{berita.tanggal}</p>
          <h1 className="font-hanken-grotesk text-green-900 font-bold text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
            {berita.judul}
          </h1>

          <div className="w-20 h-1.5 bg-[#1B4526] rounded-full mb-8"></div>

          <div className="prose prose-lg max-w-none font-montserrat text-gray-700 leading-loose text-justify">
            <p className="text-xl md:text-2xl font-medium text-gray-800 mb-6 leading-relaxed">
              {berita.ringkasan}
            </p>
            <p>
              {berita.konten}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
