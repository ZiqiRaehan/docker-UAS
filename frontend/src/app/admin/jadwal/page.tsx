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

    // Ambil daftar maskapai untuk pilihan di Form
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
        <main className="p-10 bg-gray-900 min-h-screen text-white">
            <div className="max-w-xl mx-auto bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700">
                <h1 className="text-3xl font-extrabold mb-8 text-blue-400 text-center">Input Jadwal Penerbangan</h1>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-400 mb-2">Maskapai</label>
                        <select
                            required
                            className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition"
                            onChange={(e) => setFormData({ ...formData, maskapai_id: e.target.value })}
                        >
                            <option value="">-- Pilih Maskapai --</option>
                            {maskapaiList.map((m: any) => (
                                <option key={m.id} value={m.id}>{m.nama}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Nomor Penerbangan</label>
                        <input
                            type="text" required placeholder="Contoh: GA-101"
                            className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setFormData({ ...formData, nomor_penerbangan: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Tujuan</label>
                        <input
                            type="text" required placeholder="Contoh: Jakarta (CGK)"
                            className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setFormData({ ...formData, tujuan: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Waktu Keberangkatan</label>
                        <input
                            type="datetime-local" required
                            className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setFormData({ ...formData, waktu_keberangkatan: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Gate</label>
                        <input
                            type="text" required placeholder="Contoh: A7"
                            className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setFormData({ ...formData, gate: e.target.value })}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-400 mb-2">Status</label>
                        <select
                            className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        >
                            <option value="Scheduled">Scheduled</option>
                            <option value="Delayed">Delayed</option>
                            <option value="Boarding">Boarding</option>
                            <option value="Gate Closed">Gate Closed</option>
                        </select>
                    </div>

                    <button
                        type="submit" disabled={loading}
                        className="md:col-span-2 w-full bg-blue-600 py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition duration-300 shadow-lg disabled:bg-gray-600"
                    >
                        {loading ? "Menyimpan..." : "Simpan Jadwal"}
                    </button>
                </form>
            </div>
        </main>
    );
}
