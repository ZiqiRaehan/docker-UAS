"use client";
import { useState } from "react";

export default function AdminPage() {
    const [nama, setNama] = useState("");
    const [logo, setLogo] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append("nama", nama);
        if (logo) formData.append("logo", logo);

        try {
            const res = await fetch("http://localhost:8001/api/admin/maskapai", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            alert(data.message);
            setNama(""); // Reset form
        } catch (err) {
            alert("Gagal konek ke API Backend!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="p-10 bg-gray-900 min-h-screen text-white">
            <div className="max-w-md mx-auto bg-gray-800 p-6 rounded-lg shadow-xl">
                <h1 className="text-2xl font-bold mb-6 text-blue-400">Admin: Tambah Maskapai</h1>
                <form onSubmit={handleUpload} className="space-y-4">
                    <div>
                        <label className="block mb-1">Nama Maskapai</label>
                        <input
                            type="text" value={nama} onChange={(e) => setNama(e.target.value)}
                            className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-blue-500"
                            placeholder="Contoh: Garuda Indonesia" required
                        />
                    </div>
                    <div>
                        <label className="block mb-1">Logo (JPG/PNG)</label>
                        <input
                            type="file" onChange={(e) => setLogo(e.target.files?.[0] || null)}
                            className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                            required
                        />
                    </div>
                    <button
                        type="submit" disabled={loading}
                        className="w-full bg-blue-600 py-2 rounded font-bold hover:bg-blue-700 transition duration-200 disabled:bg-gray-500"
                    >
                        {loading ? "Sedang Menyimpan..." : "Simpan Maskapai"}
                    </button>
                </form>
            </div>
        </main>
    );
}