"use client";
import { useState, useEffect } from "react";

export default function FlightHub() {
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
    const interval = setInterval(() => fetchJadwal(filterTanggal), 30000);
    return () => clearInterval(interval);
  }, [filterTanggal]);

  return (
    <main className="min-h-screen bg-[#0f0f13] text-white p-6 relative overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-amber-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h1 className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500 tracking-tight">
              ENGKOL<span className="text-white">FLIGHT</span>
            </h1>
            <p className="text-slate-400 tracking-[0.3em] text-sm font-medium mt-2">DEPARTURE INTELLIGENCE</p>
          </div>

          {/* Glass Date Picker */}
          <div className="backdrop-blur-md bg-white/5 border border-white/10 p-2 rounded-2xl flex items-center gap-3">
            <input
              type="date"
              className="bg-transparent text-amber-500 font-bold p-2 outline-none cursor-pointer text-sm tracking-widest uppercase"
              value={filterTanggal}
              onChange={(e) => setFilterTanggal(e.target.value)}
            />
            {filterTanggal && (
              <button
                onClick={() => setFilterTanggal("")}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-red-500/20 text-white transition"
              >
                ×
              </button>
            )}
          </div>
        </header>

        {/* Flight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jadwals.length > 0 ? (
            jadwals.map((j: any) => (
              <div
                key={j.id}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]"
              >
                {/* Status Pill */}
                <div className="absolute top-6 right-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${j.status === 'Boarding' ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.3)]' :
                    j.status === 'Delayed' ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.3)]' :
                      j.status === 'Gate Closed' ? 'bg-slate-500/20 border-slate-500/50 text-slate-400' :
                        'bg-amber-500/20 border-amber-500/50 text-amber-400'
                    }`}>
                    {j.status}
                  </span>
                </div>

                {/* Airline Logo & Name */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-white rounded-xl p-1 shadow-lg">
                    <img
                      src={`http://localhost:8001/storage/${j.maskapai?.logo}`}
                      alt={j.maskapai?.nama}
                      className="w-full h-full object-contain"
                      onError={(e) => (e.currentTarget.src = "https://ui-avatars.com/api/?name=" + j.maskapai?.nama)}
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">{j.maskapai?.nama}</h3>
                    <p className="text-xs text-slate-400 font-mono mt-1">{j.nomor_penerbangan}</p>
                  </div>
                </div>

                {/* Destination */}
                <div className="mb-8">
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Destination</p>
                  <h2 className="text-3xl font-black text-white group-hover:text-amber-400 transition-colors uppercase truncate">
                    {j.tujuan}
                  </h2>
                </div>

                {/* Footer Info */}
                <div className="flex justify-between items-end border-t border-white/5 pt-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Depart</p>
                    <p className="text-xl font-mono text-white">
                      {new Date(j.waktu_keberangkatan).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Gate</p>
                    <p className="text-xl font-black text-white">{j.gate}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full h-96 flex flex-col items-center justify-center text-slate-600">
              <div className="w-24 h-24 mb-6 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center animate-spin-slow">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </div>
              <p className="text-lg uppercase tracking-widest font-medium">No EngkolFlights Found</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}