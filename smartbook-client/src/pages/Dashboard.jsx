    import { useState, useEffect } from "react";
    import KamarCard from "../components/KamarCard";
    import PopupForm from "../components/PopupForm";
    import PopupDetail from "../components/PopupDetail";
    import StatCard from "../components/StatCard";
    import PopupWrapper from "../components/PopupWrapper";
    import PopupEditKamar from "../components/PopupEditKamar";

    export default function Dashboard({ lantai }) {
        const [kamarList, setKamarList] = useState([]);
        const [selectedKamar, setSelectedKamar] = useState(null);
        const [showForm, setShowForm] = useState(false);
        const [showDetail, setShowDetail] = useState(false);
        const [showTambah, setShowTambah] = useState(false); // 🧩 popup tambah kamar

        useEffect(() => {
            fetchKamar();
        }, [lantai]); // ⬅ setiap ganti lantai, reload kamar

        const fetchKamar = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/api/kamar?lantai=${lantai}`);
                const data = await res.json();
                setKamarList(data);
            } catch (err) {
                console.error("Gagal memuat data kamar:", err);
            }
        };

        const handleKamarClick = (kamar) => {
            if (kamar.status === "kosong") {
                setSelectedKamar(kamar);
                setShowForm(true);
            } else {
                setSelectedKamar(kamar);
                setShowDetail(true);
            }
        };

        // 🔹 Hitung statistik kamar
        const total = kamarList.length;
        const terisi = kamarList.filter((k) => k.status === "terisi").length;
        const kosong = total - terisi;
        const okupansi = total ? Math.round((terisi / total) * 100) : 0;

        const [showEditKamar, setShowEditKamar] = useState(false);
        const [kamarEdit, setKamarEdit] = useState(null);

        return (
            <>
                <div className="p-6 space-y-6">
                    {/* 🔹 Statistik */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <StatCard title="Total Kamar" value={total} color="bg-blue-600" />
                        <StatCard title="Terisi" value={terisi} color="bg-red-600" />
                        <StatCard title="Kosong" value={kosong} color="bg-green-600" />
                        <StatCard title="Okupansi" value={`${okupansi}%`} color="bg-indigo-600" />
                    </div>

                    {/* 🔹 Header daftar kamar */}
                    <div className="flex justify-between items-center mt-6">
                        <h2 className="text-xl font-semibold text-gray-700">
                            Lantai {lantai} — Daftar Kamar
                        </h2>
                        <button
                            onClick={() => setShowTambah(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                        >
                            + Tambah Kamar
                        </button>
                    </div>

                    {/* 🔹 Daftar kamar */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {kamarList.map((kamar) => (
                            <KamarCard
                                key={kamar.id}
                                kamar={kamar}
                                onClick={handleKamarClick}
                                onEdit={() => {
                                    setKamarEdit(kamar);
                                    setShowEditKamar(true);
                                }}
                                onDelete={async (kamar) => {
                                    if (!confirm(`Yakin hapus ${kamar.nama_kamar}?`)) return;
                                    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/kamar/${kamar.id}`, {
                                        method: "DELETE",
                                    });
                                    if (res.ok) {
                                        alert("✅ Kamar berhasil dihapus");
                                        fetchKamar();
                                    } else {
                                        alert("❌ Gagal menghapus kamar");
                                    }
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* 🔹 Popup isi penghuni */}
                {showForm && (
                    <PopupForm
                        kamar={selectedKamar}
                        onClose={() => setShowForm(false)}
                        onSaved={fetchKamar}
                    />
                )}

                {/* 🔹 Popup detail penghuni */}
                {showDetail && (
                    <PopupDetail
                        kamar={selectedKamar}
                        onClose={() => setShowDetail(false)}
                        onUpdated={fetchKamar}
                    />
                )}

                {/* 🔹 Popup tambah kamar */}
                {showTambah && (
                    <PopupWrapper title="Tambah Kamar" onClose={() => setShowTambah(false)}>
                        <form
                            onSubmit={async (e) => {
                                e.preventDefault();
                                const form = e.target;
                                const nama_kamar = form.nama_kamar.value;

                                if (!nama_kamar.trim()) {
                                    alert("Nama kamar tidak boleh kosong!");
                                    return;
                                }

                                const res = await fetch(`${import.meta.env.VITE_API_URL}/api/kamar`, {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ nama_kamar, lantai }),
                                });

                                if (res.ok) {
                                    alert("✅ Kamar berhasil ditambahkan!");
                                    setShowTambah(false);
                                    fetchKamar();
                                } else {
                                    alert("❌ Gagal menambah kamar");
                                }
                            }}
                            className="space-y-4"
                        >
                            <input
                                type="text"
                                name="nama_kamar"
                                placeholder="Contoh: Kamar 301"
                                className="w-full border p-2 rounded"
                                required
                            />
                            <div className="flex justify-end space-x-2">
                                <button
                                    type="button"
                                    onClick={() => setShowTambah(false)}
                                    className="px-4 py-2 bg-gray-400 text-white rounded"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded"
                                >
                                    Simpan
                                </button>
                            </div>
                        </form>
                    </PopupWrapper>
                )}

                {showEditKamar && (
                    <PopupEditKamar
                        kamar={kamarEdit}
                        onClose={() => setShowEditKamar(false)}
                        onSaved={fetchKamar}
                    />
                )}

            </>
        );
    }
