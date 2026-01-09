"use client";
import { useState, useEffect } from "react";

export default function AdminJadwalPage() {
    const [maskapaiList, setMaskapaiList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        maskapai_id: "",
        nomor_penerbangan: "",
        tujuan: "",
        waktu_keberangkatan: "",
        gate: "",
        status: "Scheduled",
    });

    useEffect(() => {
        fetch("http://localhost:8001/api/maskapai")
            .then((res) => res.json())
            .then((data) => setMaskapaiList(data))
            .catch(() => console.error("Gagal mengambil data maskapai"));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("http://localhost:8001/api/admin/jadwal", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            alert(data.message);
        } catch (err) {
            alert("Gagal simpan jadwal!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#111115] text-white p-6 md:p-12 font-sans flex items-center justify-center relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-900/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-orange-900/10 rounded-full blur-[100px]" />

            <div className="relative z-10 w-full max-w-4xl">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h4 className="text-amber-500 font-bold tracking-[0.2em] uppercase text-xs mb-1">Flight Control</h4>
                        <h1 className="text-3xl font-black text-white">Schedule New Flight</h1>
                    </div>
                    <button className="hidden md:block bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-lg border border-white/10 transition">
                        View All Flights
                    </button>
                </div>

                <div className="bg-[#1a1a20] border border-slate-800 rounded-3xl p-8 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Section 1: Carrier Info */}
                        <div>
                            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 border-b border-slate-800 pb-2">Carrier Information</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="group">
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Airline</label>
                                    <select
                                        required
                                        className="w-full h-[50px] bg-[#111115] rounded-xl border border-slate-700 px-4 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition appearance-none cursor-pointer"
                                        onChange={(e) => setFormData({ ...formData, maskapai_id: e.target.value })}
                                    >
                                        <option value="">Select Airline...</option>
                                        {maskapaiList.map((m: any) => (
                                            <option key={m.id} value={m.id}>{m.nama}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="group">
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Flight Number</label>
                                    <input
                                        type="text" required placeholder="GA-101"
                                        className="w-full h-[50px] bg-[#111115] rounded-xl border border-slate-700 px-4 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition font-mono uppercase"
                                        onChange={(e) => setFormData({ ...formData, nomor_penerbangan: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Route & Time */}
                        <div>
                            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 border-b border-slate-800 pb-2">Route & Timing</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Destination</label>
                                    <input
                                        type="text" required placeholder="JAKARTA (CGK)"
                                        className="w-full h-[50px] bg-[#111115] rounded-xl border border-slate-700 px-4 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition uppercase"
                                        onChange={(e) => setFormData({ ...formData, tujuan: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Departure Time</label>
                                    <input
                                        type="datetime-local" required
                                        className="w-full h-[50px] bg-[#111115] rounded-xl border border-slate-700 px-4 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition cursor-pointer text-slate-300"
                                        onChange={(e) => setFormData({ ...formData, waktu_keberangkatan: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Ground Ops */}
                        <div className="bg-amber-500/5 p-6 rounded-2xl border border-amber-500/10">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-amber-500 mb-2">Assigned Gate</label>
                                    <input
                                        type="text" required placeholder="e.g. A12"
                                        className="w-full h-[50px] bg-[#111115] rounded-xl border border-amber-900/30 px-4 focus:border-amber-500 outline-none transition uppercase font-bold text-center text-lg"
                                        onChange={(e) => setFormData({ ...formData, gate: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-amber-500 mb-2">Current Status</label>
                                    <div className="relative">
                                        <select
                                            className="w-full h-[50px] bg-[#111115] rounded-xl border border-amber-900/30 px-4 focus:border-amber-500 outline-none transition appearance-none cursor-pointer"
                                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                            defaultValue="Scheduled"
                                        >
                                            <option value="Scheduled">Scheduled</option>
                                            <option value="Delayed">Delayed</option>
                                            <option value="Boarding">Boarding</option>
                                            <option value="Gate Closed">Gate Closed</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                            ▼
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit" disabled={loading}
                            className="w-full bg-white text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-slate-200 transition-colors shadow-xl disabled:opacity-50"
                        >
                            {loading ? "System Processing..." : "Initialize Flight Schedule"}
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
