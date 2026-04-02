import { notFound } from "next/navigation";
import Link from "next/link";
import { dummySDA } from "../../../components/sdapage/sdaData";

export default function SDADetailPage({ params }: { params: { id: string } }) {
  const sda = dummySDA.find((item) => item.id === params.id);

  if (!sda) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-[120px] md:pt-[150px] pb-20 px-4 md:px-10 flex flex-col items-center">
      <div className="w-full max-w-4xl flex justify-start mb-6">
        <Link href="/sumberdayaalam">
          <button className="px-5 py-2 lg:px-6 lg:py-2.5 bg-gray-200 text-primary-100 font-bold rounded-xl hover:bg-gray-300 transition shadow-sm font-montserrat flex items-center gap-x-2 text-sm lg:text-base">
            &larr; Kembali
          </button>
        </Link>
      </div>

      <div className="w-full max-w-4xl bg-white rounded-[1.563vw] shadow-xl overflow-hidden border border-gray-200 p-8 md:p-12">
        <h1 className="font-hanken-grotesk text-primary-100 font-bold text-4xl md:text-5xl text-center mb-6">
          {sda.name}
        </h1>

        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-8">
          <div className="w-full md:w-1/2 aspect-video bg-[#D9D9D9] rounded-xl overflow-hidden border-2 border-primary-100 shadow-md flex justify-center items-center relative">
            {/* Gunakan img biasa untuk mockup, bila ada path yang benar bisa pake next/image */}
            <img src={sda.imageUrl} alt={sda.name} className="object-cover w-full h-full" />
          </div>
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <h2 className="font-montserrat font-bold text-2xl text-gray-800 mb-4">Ringkasan</h2>
            <p className="font-montserrat text-lg text-gray-600 leading-relaxed text-justify">
              {sda.description}
            </p>
          </div>
        </div>

        <hr className="my-8 border-t-2 border-gray-200" />

        <div>
          <h2 className="font-montserrat font-bold text-2xl text-gray-800 mb-4">Penjelasan Lebih Lanjut</h2>
          <p className="font-montserrat text-lg text-gray-700 leading-relaxed text-justify">
            {sda.content}
          </p>
        </div>
      </div>
    </div>
  );
}
