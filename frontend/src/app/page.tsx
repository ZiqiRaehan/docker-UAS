"use client";
import { useState, useEffect } from "react";

export default function PapanKeberangkatanModern() {
  const [jadwals, setJadwals] = useState([]);
  const [filterTanggal, setFilterTanggal] = useState("");

  const fetchJadwal = (tanggal = "") => {
    let url = "http://localhost:8001/api/jadwal";
    if (tanggal) url += `?tanggal=${tanggal}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setJadwals(data))
      .catch((err) => console.error("Gagal ambil jadwal", err));
  };

  useEffect(() => {
    fetchJadwal(filterTanggal);
    // Auto-refresh setiap 30 detik agar real-time
    const interval = setInterval(() => fetchJadwal(filterTanggal), 30000);
    return () => clearInterval(interval);
  }, [filterTanggal]);

  return (
    <main className="min-h-screen bg-[#0a0a0c] text-slate-200 p-4 md:p-10 font-sans selection:bg-blue-500">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/20">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter uppercase italic">SkyLink Terminal</h1>
            <p className="text-slate-500 text-sm font-medium tracking-widest uppercase">Live Departure Board</p>
          </div>
        </div>

        {/* Modern Date Picker */}
        <div className="flex items-center bg-[#16161a] border border-slate-800 p-1.5 rounded-2xl shadow-inner">
          <input
            type="date"
            className="bg-transparent text-blue-400 font-bold p-2 outline-none cursor-pointer text-sm"
            value={filterTanggal}
            onChange={(e) => setFilterTanggal(e.target.value)}
          />
          {filterTanggal && (
            <button
              onClick={() => setFilterTanggal("")}
              className="bg-slate-800 hover:bg-red-900/30 hover:text-red-500 text-slate-400 p-2 rounded-xl transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          )}
        </div>
      </div>

      {/* Main Board Table */}
      <div className="max-w-7xl mx-auto bg-[#111114] border border-slate-800/50 rounded-[2rem] overflow-hidden shadow-2xl shadow-black/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/50 text-slate-500 text-xs uppercase tracking-[0.2em] font-bold">
                <th className="py-6 px-8">Airline Info</th>
                <th className="py-6 px-6">Flight No.</th>
                <th className="py-6 px-6">Destination</th>
                <th className="py-6 px-6 text-center">Departure</th>
                <th className="py-6 px-6 text-center">Gate</th>
                <th className="py-6 px-8 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/30">
              {jadwals.length > 0 ? (
                jadwals.map((j: any) => (
                  <tr key={j.id} className="group hover:bg-blue-600/[0.02] transition-colors">
                    <td className="py-6 px-8">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-white rounded-2xl p-2 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                          <img
                            src={`http://localhost:8001/storage/${j.maskapai?.logo}`}
                            alt={j.maskapai?.nama}
                            className="w-full h-full object-contain"
                            onError={(e) => (e.currentTarget.src = "https://ui-avatars.com/api/?name=" + j.maskapai?.nama)}
                          />
                        </div>
                        <span className="font-bold text-lg text-slate-100 uppercase tracking-tight">{j.maskapai?.nama}</span>
                      </div>
                    </td>
                    <td className="py-6 px-6">
                      <span className="bg-slate-800 text-blue-400 font-mono text-base px-3 py-1.5 rounded-lg border border-slate-700">
                        {j.nomor_penerbangan}
                      </span>
                    </td>
                    <td className="py-6 px-6">
                      <div className="flex flex-col">
                        <span className="text-xl font-black text-white uppercase">{j.tujuan}</span>
                        <span className="text-xs text-slate-500 font-medium">International Airport</span>
                      </div>
                    </td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-2xl font-light text-slate-100">
                        {new Date(j.waktu_keberangkatan).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                      </span>
                    </td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-xl font-bold text-white bg-[#1a1a1e] px-4 py-2 rounded-xl border border-slate-800">
                        {j.gate}
                      </span>
                    </td>
                    <td className="py-6 px-8 text-right">
                      <div className="flex justify-end">
                        <span className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-widest border ${j.status === 'Boarding' ? 'bg-green-500/10 border-green-500/50 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.1)]' :
                            j.status === 'Delayed' ? 'bg-red-500/10 border-red-500/50 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.1)]' :
                              j.status === 'Gate Closed' ? 'bg-slate-500/10 border-slate-500/50 text-slate-500' :
                                'bg-blue-500/10 border-blue-500/50 text-blue-500'
                          }`}>
                          <span className={`w-2 h-2 rounded-full animate-pulse ${j.status === 'Boarding' ? 'bg-green-500' : j.status === 'Delayed' ? 'bg-red-500' : 'bg-blue-500'
                            }`}></span>
                          {j.status}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-32 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-20">
                      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <p className="text-xl font-medium uppercase tracking-widest italic">No Flight Scheduled</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10px] uppercase tracking-[0.3em] font-bold">
        <p>Real-time Synchronization Active</p>
        <p className="text-blue-500/50 mt-4 md:mt-0">© 2026 SkyLink Digital Systems</p>
      </div>
    </main>
  );
}