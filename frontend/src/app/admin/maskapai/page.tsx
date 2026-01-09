"use client";
import { useState } from "react";

export default function AdminMaskapaiPage() {
    const [nama, setNama] = useState("");
    const [logo, setLogo] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setLogo(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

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
            setNama("");
            setLogo(null);
            setPreviewUrl(null);
        } catch (err) {
            alert("Gagal konek ke API Backend!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen bg-[#1e1e24] text-slate-200 font-sans">
            {/* Left Panel: Control Form */}
            <div className="w-full md:w-1/2 p-12 flex flex-col justify-center border-r border-slate-700/50 relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 to-orange-600"></div>

                <div className="max-w-md mx-auto w-full">
                    <h4 className="text-amber-500 font-bold tracking-widest uppercase mb-2 text-xs">Admin Operation</h4>
                    <h1 className="text-4xl font-black text-white mb-8">Add New Fleet</h1>

                    <form onSubmit={handleUpload} className="space-y-8">
                        <div className="group">
                            <label className="block text-sm font-medium text-slate-400 mb-2 transition-colors group-focus-within:text-amber-500">Airline Name</label>
                            <input
                                type="text"
                                value={nama}
                                onChange={(e) => setNama(e.target.value)}
                                className="w-full bg-[#15151a] border border-slate-700 text-white rounded-xl p-4 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all placeholder-slate-600"
                                placeholder="e.g. SKYLINE AIRWAYS"
                                required
                            />
                        </div>

                        <div className="group">
                            <label className="block text-sm font-medium text-slate-400 mb-2 transition-colors group-focus-within:text-amber-500">Company Logo</label>
                            <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:bg-[#15151a] hover:border-amber-500/50 transition-all cursor-pointer group-hover:border-amber-500/50">
                                <input
                                    type="file"
                                    onChange={handleLogoChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    accept="image/*"
                                    required
                                />
                                <div className="text-slate-500 group-hover:text-slate-300">
                                    <svg className="w-8 h-8 mx-auto mb-2 text-slate-600 group-hover:text-amber-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    <span className="text-sm font-semibold">Click to upload logo</span>
                                    <p className="text-xs mt-1 text-slate-600">SVG, PNG, JPG (Max 2MB)</p>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Processing...
                                </span>
                            ) : "Confirm Addition"}
                        </button>
                    </form>
                </div>
            </div>

            {/* Right Panel: Live Preview */}
            <div className="hidden md:flex w-1/2 bg-[#15151a] items-center justify-center relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(245,158,11,0.1),_transparent_70%)]"></div>
                <div className="absolute bottom-0 right-0 p-10 opacity-10">
                    <h1 className="text-9xl font-black text-white stroke-text">ADMIN</h1>
                </div>

                <div className="relative z-10 w-[350px]">
                    <div className="bg-[#1e1e24]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-6 shadow-2xl">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-slate-200">
                                {previewUrl ? (
                                    <img src={previewUrl} className="w-full h-full object-contain p-2" alt="Preview" />
                                ) : (
                                    <span className="text-slate-300 text-2xl font-black">?</span>
                                )}
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-xl uppercase tracking-tight">{nama || "AIRLINE NAME"}</h3>
                                <p className="text-amber-500 text-xs font-mono">CODE: ???</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                                <div className="h-full w-2/3 bg-amber-500 rounded-full"></div>
                            </div>
                            <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden w-1/2"></div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-xs text-slate-500 uppercase tracking-widest">
                            <span>Status: Active</span>
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                    <p className="text-center text-slate-500 text-xs uppercase tracking-widest mt-8 font-medium">Live Card Preview</p>
                </div>
            </div>
        </main>
    );
}