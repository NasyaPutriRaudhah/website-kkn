"use client";
import React, { useState } from "react";
import Link from "next/link";
import { beritaKesehatan } from "./kesehatanData";

// ─────────────────────────────────────────────
// WHO Height-for-Age reference data (0–60 bulan)
// Sumber: WHO Child Growth Standards
// Format: [median, SD] per usia (bulan)
// ─────────────────────────────────────────────
const whoBoysHFA: Record<number, [number, number]> = {
  0: [49.9, 1.89], 1: [54.7, 2.00], 2: [58.4, 2.09], 3: [61.4, 2.17], 4: [63.9, 2.23],
  5: [65.9, 2.28], 6: [67.6, 2.32], 7: [69.2, 2.36], 8: [70.6, 2.40], 9: [72.0, 2.44],
  10: [73.3, 2.48], 11: [74.5, 2.51], 12: [75.7, 2.54], 13: [76.9, 2.57], 14: [78.0, 2.60],
  15: [79.1, 2.63], 16: [80.2, 2.66], 17: [81.2, 2.69], 18: [82.3, 2.72], 19: [83.2, 2.75],
  20: [84.2, 2.78], 21: [85.1, 2.80], 22: [86.0, 2.83], 23: [86.9, 2.86], 24: [87.8, 2.89],
  25: [88.6, 2.91], 26: [89.5, 2.94], 27: [90.3, 2.97], 28: [91.1, 3.00], 29: [91.9, 3.02],
  30: [92.7, 3.05], 31: [93.5, 3.08], 32: [94.2, 3.10], 33: [95.0, 3.13], 34: [95.7, 3.16],
  35: [96.4, 3.18], 36: [97.0, 3.21], 37: [97.7, 3.24], 38: [98.4, 3.26], 39: [99.1, 3.29],
  40: [99.7, 3.32], 41: [100.4, 3.34], 42: [101.0, 3.37], 43: [101.7, 3.40], 44: [102.3, 3.42],
  45: [102.9, 3.45], 46: [103.5, 3.47], 47: [104.1, 3.50], 48: [104.7, 3.53], 49: [105.3, 3.55],
  50: [105.9, 3.58], 51: [106.5, 3.60], 52: [107.0, 3.63], 53: [107.6, 3.65], 54: [108.2, 3.68],
  55: [108.7, 3.70], 56: [109.3, 3.73], 57: [109.8, 3.75], 58: [110.4, 3.78], 59: [110.9, 3.80],
  60: [111.5, 3.83],
};

const whoGirlsHFA: Record<number, [number, number]> = {
  0: [49.1, 1.86], 1: [53.7, 1.98], 2: [57.1, 2.06], 3: [59.8, 2.13], 4: [62.1, 2.19],
  5: [64.0, 2.24], 6: [65.7, 2.29], 7: [67.3, 2.33], 8: [68.7, 2.37], 9: [70.1, 2.41],
  10: [71.5, 2.45], 11: [72.8, 2.49], 12: [74.0, 2.53], 13: [75.2, 2.57], 14: [76.4, 2.60],
  15: [77.5, 2.64], 16: [78.6, 2.68], 17: [79.7, 2.71], 18: [80.7, 2.75], 19: [81.7, 2.78],
  20: [82.7, 2.82], 21: [83.7, 2.85], 22: [84.6, 2.89], 23: [85.5, 2.92], 24: [86.4, 2.96],
  25: [87.3, 2.99], 26: [88.2, 3.02], 27: [89.1, 3.06], 28: [89.9, 3.09], 29: [90.7, 3.12],
  30: [91.6, 3.16], 31: [92.4, 3.19], 32: [93.2, 3.22], 33: [94.0, 3.25], 34: [94.7, 3.29],
  35: [95.5, 3.32], 36: [96.2, 3.35], 37: [97.0, 3.38], 38: [97.7, 3.41], 39: [98.4, 3.44],
  40: [99.1, 3.47], 41: [99.8, 3.50], 42: [100.5, 3.53], 43: [101.2, 3.56], 44: [101.9, 3.59],
  45: [102.6, 3.62], 46: [103.2, 3.65], 47: [103.9, 3.68], 48: [104.6, 3.71], 49: [105.2, 3.73],
  50: [105.9, 3.76], 51: [106.5, 3.79], 52: [107.2, 3.82], 53: [107.8, 3.85], 54: [108.4, 3.87],
  55: [109.1, 3.90], 56: [109.7, 3.93], 57: [110.3, 3.96], 58: [110.9, 3.99], 59: [111.5, 4.01],
  60: [112.2, 4.04],
};

const whoBoysWFA: Record<number, [number, number]> = {
  0: [3.3, 0.45], 1: [4.5, 0.55], 2: [5.6, 0.63], 3: [6.4, 0.69], 4: [7.0, 0.74],
  5: [7.5, 0.78], 6: [7.9, 0.82], 7: [8.3, 0.85], 8: [8.6, 0.88], 9: [8.9, 0.91],
  10: [9.2, 0.93], 11: [9.4, 0.95], 12: [9.6, 0.98], 13: [9.9, 1.00], 14: [10.1, 1.02],
  15: [10.3, 1.04], 16: [10.5, 1.06], 17: [10.7, 1.08], 18: [10.9, 1.10], 19: [11.1, 1.12],
  20: [11.3, 1.14], 21: [11.5, 1.15], 22: [11.6, 1.17], 23: [11.8, 1.19], 24: [12.0, 1.21],
  25: [12.2, 1.23], 26: [12.3, 1.24], 27: [12.5, 1.26], 28: [12.7, 1.28], 29: [12.8, 1.30],
  30: [13.0, 1.31], 31: [13.1, 1.33], 32: [13.3, 1.35], 33: [13.4, 1.36], 34: [13.6, 1.38],
  35: [13.7, 1.40], 36: [13.9, 1.41], 37: [14.0, 1.43], 38: [14.2, 1.44], 39: [14.3, 1.46],
  40: [14.5, 1.48], 41: [14.6, 1.49], 42: [14.8, 1.51], 43: [14.9, 1.52], 44: [15.0, 1.54],
  45: [15.2, 1.55], 46: [15.3, 1.57], 47: [15.4, 1.58], 48: [15.6, 1.60], 49: [15.7, 1.61],
  50: [15.9, 1.63], 51: [16.0, 1.64], 52: [16.1, 1.66], 53: [16.3, 1.67], 54: [16.4, 1.69],
  55: [16.5, 1.70], 56: [16.7, 1.72], 57: [16.8, 1.73], 58: [16.9, 1.75], 59: [17.1, 1.76],
  60: [17.2, 1.78],
};

const whoGirlsWFA: Record<number, [number, number]> = {
  0: [3.2, 0.43], 1: [4.2, 0.52], 2: [5.1, 0.59], 3: [5.8, 0.64], 4: [6.4, 0.69],
  5: [6.9, 0.73], 6: [7.3, 0.76], 7: [7.6, 0.79], 8: [7.9, 0.82], 9: [8.2, 0.84],
  10: [8.5, 0.87], 11: [8.7, 0.89], 12: [8.9, 0.91], 13: [9.2, 0.93], 14: [9.4, 0.95],
  15: [9.6, 0.97], 16: [9.8, 0.99], 17: [10.0, 1.01], 18: [10.2, 1.03], 19: [10.4, 1.05],
  20: [10.6, 1.07], 21: [10.9, 1.09], 22: [11.1, 1.11], 23: [11.3, 1.12], 24: [11.5, 1.14],
  25: [11.7, 1.16], 26: [11.9, 1.18], 27: [12.1, 1.20], 28: [12.3, 1.21], 29: [12.5, 1.23],
  30: [12.7, 1.25], 31: [12.9, 1.27], 32: [13.1, 1.28], 33: [13.3, 1.30], 34: [13.5, 1.32],
  35: [13.7, 1.33], 36: [13.9, 1.35], 37: [14.1, 1.37], 38: [14.2, 1.38], 39: [14.4, 1.40],
  40: [14.6, 1.42], 41: [14.8, 1.43], 42: [14.9, 1.45], 43: [15.1, 1.46], 44: [15.3, 1.48],
  45: [15.4, 1.50], 46: [15.6, 1.51], 47: [15.8, 1.53], 48: [15.9, 1.54], 49: [16.1, 1.56],
  50: [16.3, 1.57], 51: [16.4, 1.59], 52: [16.6, 1.60], 53: [16.8, 1.62], 54: [16.9, 1.63],
  55: [17.1, 1.65], 56: [17.3, 1.66], 57: [17.4, 1.68], 58: [17.6, 1.69], 59: [17.8, 1.71],
  60: [17.9, 1.72],
};

function calcZScore(value: number, median: number, sd: number): number {
  return (value - median) / sd;
}

function stuntingCategory(z: number): { label: string; color: string; bg: string } {
  if (z < -3) return { label: "Stunting Berat", color: "text-red-700", bg: "bg-red-100 border-red-400" };
  if (z < -2) return { label: "Stunting", color: "text-orange-600", bg: "bg-orange-100 border-orange-400" };
  if (z <= 2) return { label: "Normal", color: "text-green-700", bg: "bg-green-100 border-green-400" };
  return { label: "Tinggi (di atas rata-rata)", color: "text-blue-700", bg: "bg-blue-100 border-blue-400" };
}

function weightCategory(z: number): { label: string; color: string } {
  if (z < -3) return { label: "Gizi Buruk", color: "text-red-700" };
  if (z < -2) return { label: "Gizi Kurang", color: "text-orange-600" };
  if (z <= 2) return { label: "Gizi Baik", color: "text-green-700" };
  return { label: "Berisiko Gizi Lebih", color: "text-yellow-600" };
}

const KalkulatorStunting = () => {
  const [usia, setUsia] = useState("");
  const [gender, setGender] = useState<"L" | "P">("L");
  const [tinggiBadan, setTinggiBadan] = useState("");
  const [beratBadan, setBeratBadan] = useState("");
  const [result, setResult] = useState<null | {
    zHFA: number; zWFA: number;
    stunting: ReturnType<typeof stuntingCategory>;
    weight: ReturnType<typeof weightCategory>;
    medianTB: number; medianBB: number;
  }>(null);
  const [error, setError] = useState("");

  const handleHitung = () => {
    setError(""); setResult(null);
    const usiaNum = parseInt(usia);
    const tbNum = parseFloat(tinggiBadan);
    const bbNum = parseFloat(beratBadan);
    if (isNaN(usiaNum) || usiaNum < 0 || usiaNum > 60) return setError("Usia harus antara 0–60 bulan.");
    if (isNaN(tbNum) || tbNum <= 0) return setError("Masukkan tinggi badan yang valid (cm).");
    if (isNaN(bbNum) || bbNum <= 0) return setError("Masukkan berat badan yang valid (kg).");
    const hfaRef = gender === "L" ? whoBoysHFA : whoGirlsHFA;
    const wfaRef = gender === "L" ? whoBoysWFA : whoGirlsWFA;
    const [medHFA, sdHFA] = hfaRef[usiaNum];
    const [medWFA, sdWFA] = wfaRef[usiaNum];
    setResult({
      zHFA: calcZScore(tbNum, medHFA, sdHFA),
      zWFA: calcZScore(bbNum, medWFA, sdWFA),
      stunting: stuntingCategory(calcZScore(tbNum, medHFA, sdHFA)),
      weight: weightCategory(calcZScore(bbNum, medWFA, sdWFA)),
      medianTB: medHFA, medianBB: medWFA,
    });
  };

  const handleReset = () => { setUsia(""); setGender("L"); setTinggiBadan(""); setBeratBadan(""); setResult(null); setError(""); };

  return (
    <div className="mt-12 w-full">
      <div className="flex items-center gap-3 mb-2">
        <div className="flex-1 h-[3px] bg-gradient-to-r from-transparent to-[#1B4526] rounded" />
        <h2 className="text-[1.8vw] font-bold text-green-900 text-center whitespace-nowrap">
          🧮 Kalkulator Deteksi Stunting
        </h2>
        <div className="flex-1 h-[3px] bg-gradient-to-l from-transparent to-[#1B4526] rounded" />
      </div>
      <p className="text-center text-gray-500 text-sm mb-6">
        Berdasarkan Standar WHO Child Growth Standards · Z-Score Tinggi/Usia & Berat/Usia
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="bg-white border border-green-200 rounded-2xl shadow-md p-6 flex flex-col gap-5">
          <h3 className="font-semibold text-green-900 text-lg">Data Anak</h3>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Jenis Kelamin</label>
            <div className="flex gap-3">
              {(["L", "P"] as const).map((g) => (
                <button key={g} onClick={() => setGender(g)}
                  className={`flex-1 py-2.5 rounded-xl border-2 font-semibold text-sm transition-all duration-200 ${gender === g ? "bg-[#1B4526] text-white border-[#1B4526]" : "bg-white text-gray-600 border-gray-300 hover:border-green-400"
                    }`}>
                  {g === "L" ? "👦 Laki-laki" : "👧 Perempuan"}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Usia <span className="text-gray-400">(0–60 bulan)</span></label>
            <div className="relative">
              <input type="number" min={0} max={60} value={usia} onChange={(e) => setUsia(e.target.value)}
                placeholder="Contoh: 24"
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">bulan</span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Tinggi / Panjang Badan</label>
            <div className="relative">
              <input type="number" min={0} value={tinggiBadan} onChange={(e) => setTinggiBadan(e.target.value)}
                placeholder="Contoh: 85.5"
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">cm</span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Berat Badan</label>
            <div className="relative">
              <input type="number" min={0} value={beratBadan} onChange={(e) => setBeratBadan(e.target.value)}
                placeholder="Contoh: 11.2"
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">kg</span>
            </div>
          </div>

          {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">⚠️ {error}</p>}

          <div className="flex gap-3 mt-1">
            <button onClick={handleHitung}
              className="flex-1 bg-gradient-to-b from-[#1B4526] to-[#43AB5E] text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity text-sm shadow">
              Hitung Sekarang
            </button>
            <button onClick={handleReset}
              className="px-5 bg-gray-100 text-gray-600 font-medium py-3 rounded-xl hover:bg-gray-200 transition text-sm border border-gray-300">
              Reset
            </button>
          </div>
        </div>

        {/* Hasil */}
        <div className="flex flex-col gap-4">
          {!result ? (
            <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center text-gray-400 min-h-[200px]">
              <span className="text-5xl mb-3">📊</span>
              <p className="text-base font-medium">Isi data anak lalu klik<br /><strong>Hitung Sekarang</strong></p>
              <p className="text-xs mt-2">Hasil akan muncul di sini</p>
            </div>
          ) : (
            <>
              <div className={`border-2 rounded-2xl p-5 ${result.stunting.bg}`}>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Status Tinggi/Usia (TB/U)</p>
                <p className={`text-2xl font-bold ${result.stunting.color} mb-1`}>{result.stunting.label}</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-sm text-gray-600">Z-Score:</span>
                  <span className={`font-bold text-lg ${result.stunting.color}`}>{result.zHFA.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Median WHO usia ini: <strong>{result.medianTB} cm</strong></p>
              </div>

              <div className="border-2 border-gray-300 bg-white rounded-2xl p-5">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Status Berat/Usia (BB/U)</p>
                <p className={`text-2xl font-bold ${result.weight.color} mb-1`}>{result.weight.label}</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-sm text-gray-600">Z-Score:</span>
                  <span className={`font-bold text-lg ${result.weight.color}`}>{result.zWFA.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Median WHO usia ini: <strong>{result.medianBB} kg</strong></p>
              </div>

              <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-4">
                <p className="text-xs font-bold text-yellow-700 mb-1">⚠️ Catatan Penting</p>
                <p className="text-xs text-yellow-800 leading-relaxed">
                  Hasil ini bersifat <strong>informatif</strong> dan bukan diagnosis medis.
                  Jika anak terdeteksi stunting atau gizi kurang, segera konsultasikan ke <strong>Puskesmas atau tenaga kesehatan</strong> terdekat.
                </p>
              </div>
            </>
          )}

          <div className="bg-white border border-gray-200 rounded-2xl p-4 text-xs">
            <p className="font-semibold text-gray-600 mb-2">Panduan Z-Score TB/U:</p>
            <div className="flex flex-col gap-1">
              {([
                ["< -3 SD", "Stunting Berat", "text-red-600"],
                ["-3 s.d. < -2 SD", "Stunting", "text-orange-500"],
                ["-2 s.d. +2 SD", "Normal", "text-green-600"],
                ["> +2 SD", "Tinggi (di atas rata-rata)", "text-blue-600"],
              ] as [string, string, string][]).map(([range, label, color]) => (
                <div key={range} className="flex justify-between items-center py-1 border-b border-gray-100 last:border-0">
                  <span className="font-mono text-gray-500">{range}</span>
                  <span className={`font-semibold ${color}`}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
const kesehatanData = [
  { nama: "Puskesmas Kota A", alamat: "Jl. Sehat No. 3, Kota A", gambar: "/kesehatan/puskesmas1.jpg" },
  { nama: "Rumah Sakit Umum Kota B", alamat: "Jl. Medis No. 8, Kota B", gambar: "/kesehatan/rsu2.jpg" },
  { nama: "Klinik Pratama Kota C", alamat: "Jl. Dokter No. 12, Kota C", gambar: "/kesehatan/klinik3.jpg" },
];

const KesehatanPage = () => {
  const generateMapsLink = (alamat: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat)}`;

  return (
    <div className="font-montserrat mt-14 mb-16 px-12 w-full">
      <h1 className="text-[2.5vw] font-bold text-green-900 mb-[1.5vw] text-center">Kesehatan</h1>

      <div className="w-full overflow-x-auto">
        <table className="w-full text-lg border border-gray-400 shadow-md rounded-lg border-collapse">
          <thead>
            <tr className="bg-gradient-to-b from-[#1B4526] via-[#1B4526] to-[#43AB5E] text-white font-medium text-left">
              <th className="px-6 h-16 border border-gray-400 w-[5%] text-center">No</th>
              <th className="px-6 h-16 border border-gray-400 w-[20%] text-center">Nama Tempat</th>
              <th className="px-6 h-16 border border-gray-400 w-[30%] text-center">Alamat</th>
              <th className="px-6 h-16 border border-gray-400 w-[15%] text-center">Lokasi</th>
              <th className="px-6 h-16 border border-gray-400 w-[30%] text-center">Gambar</th>
            </tr>
          </thead>
          <tbody>
            {kesehatanData.map((item, index) => (
              <tr key={index} className={`${index % 2 === 0 ? "bg-gray-50" : "bg-gray-100"} hover:bg-green-50 transition text-black`}>
                <td className="px-6 h-20 border border-gray-400 text-center font-medium">{index + 1}</td>
                <td className="px-6 h-20 border border-gray-400 font-semibold">{item.nama}</td>
                <td className="px-6 h-20 border border-gray-400">{item.alamat}</td>
                <td className="px-6 h-20 border border-gray-400 text-center">
                  <a href={generateMapsLink(item.alamat)} target="_blank" rel="noopener noreferrer"
                    className="inline-block text-blue-600 bg-white border border-blue-600 px-5 py-2 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition duration-300 ease-in-out">
                    Lihat Peta
                  </a>
                </td>
                <td className="px-6 h-20 border border-gray-400 text-center">
                  <img src={item.gambar} alt={item.nama} className="w-full max-w-[250px] h-36 object-cover rounded-md shadow mx-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <KalkulatorStunting />

      {/* Edukasi Kesehatan */}
      <div className="mt-20 w-full mb-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-1 bg-[#1B4526] rounded-full"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-green-900 border-[#1B4526]">
            Edu-Sehat (Artikel Kesehatan)
          </h2>
          <div className="flex-1 h-[2px] bg-gray-200"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {beritaKesehatan.map((berita, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="h-44 bg-blue-50 relative flex items-center justify-center border-b border-gray-100">
                {/* Fallback image style */}
                <span className="text-5xl">📰</span>
              </div>
              <div className="p-6">
                <p className="text-xs text-green-700 font-semibold mb-2">{berita.tanggal}</p>
                <h3 className="font-bold text-[17px] text-gray-800 mb-3 leading-snug hover:text-green-600 transition cursor-pointer">{berita.judul}</h3>
                <p className="text-sm text-gray-600 leading-relaxed text-justify line-clamp-3">
                  {berita.ringkasan}
                </p>
                <Link href={`/kesehatan/${berita.id}`}>
                  <button className="mt-5 text-sm text-[#1B4526] font-bold hover:underline">Baca Selengkapnya &rarr;</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating WA Button for Doctor Consultation */}
      <a
        href="https://wa.me/6281234567890?text=Halo%20Dokter,%20saya%20ingin%20konsultasi%20mengenai%20kesehatan%20saya..."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 bg-green-500 text-white p-4 rounded-full shadow-[0_4px_14px_0_rgba(34,197,94,0.39)] hover:shadow-[0_6px_20px_rgba(34,197,94,0.23)] hover:bg-green-600 hover:-translate-y-1 transition-all duration-300 z-50 flex items-center gap-2 group cursor-pointer"
        title="Konsultasi Kesehatan dengan Dokter"
      >
        <span className="hidden lg:inline-block font-semibold opacity-0 w-0 group-hover:w-auto group-hover:opacity-100 group-hover:pr-2 overflow-hidden transition-all duration-300 whitespace-nowrap">
          Konsultasi Dokter
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 md:h-8 md:w-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 3.825 0 6.938 3.112 6.938 6.937 0 3.824-3.113 6.938-6.938 6.938z" />
        </svg>
      </a>
    </div>
  );
};

export default KesehatanPage;
