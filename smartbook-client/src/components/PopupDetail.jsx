import { useEffect, useState } from "react";
import { PopupEdit } from "./PopupEdit.jsx";
import PopupWrapper from "./PopupWrapper";

export default function PopupDetail({ kamar, onClose, onUpdated }) {
    const [penyewa, setPenyewa] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editOpen, setEditOpen] = useState(false);

    // 🔹 Fetch data penyewa saat popup dibuka
    useEffect(() => {
        const fetchPenyewa = async () => {
            try {
                const res = await fetch(
                    `${import.meta.env.VITE_API_URL}/api/penyewa?kamar=${kamar.id}`
                );
                const data = await res.json();
                setPenyewa(data);
            } catch (err) {
                console.error("Gagal ambil data penyewa:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchPenyewa();
    }, [kamar.id]);

    // 🔹 Kosongkan kamar
    const handleKosongkan = async () => {
        if (!confirm("Yakin ingin mengosongkan kamar ini?")) return;

        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/api/kamar/${kamar.id}/kosongkan`,
                { method: "PATCH" }
            );
            const result = await res.json();

            if (res.ok) {
                alert(result.message || "✅ Kamar telah dikosongkan.");
                onUpdated();
                onClose();
            } else {
                alert("❌ Gagal mengosongkan kamar: " + (result.message || "Error tidak diketahui."));
            }
        } catch (error) {
            alert("❌ Error koneksi ke server: " + error.message);
        }
    };

    // 🔹 Edit nama kamar
    const handleEditKamar = async () => {
        const namaBaru = prompt("Masukkan nama baru untuk kamar:", kamar.nama_kamar);
        if (!namaBaru || namaBaru.trim() === "") return;

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/kamar/${kamar.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nama_kamar: namaBaru }),
            });

            const result = await res.json();
            if (res.ok) {
                alert(result.message || "✅ Nama kamar berhasil diupdate!");
                onUpdated();
            } else {
                alert(result.message || "❌ Gagal mengupdate nama kamar.");
            }
        } catch (error) {
            alert("❌ Error koneksi ke server: " + error.message);
        }
    };

    // 🔹 Hapus kamar
    const handleHapusKamar = async () => {
        if (!confirm(`Yakin ingin menghapus ${kamar.nama_kamar}?`)) return;

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/kamar/${kamar.id}`, {
                method: "DELETE",
            });

            const result = await res.json();
            if (res.ok) {
                alert(result.message || "🗑️ Kamar berhasil dihapus!");
                onUpdated();
                onClose();
            } else {
                alert(result.message || "❌ Gagal menghapus kamar.");
            }
        } catch (error) {
            alert("❌ Error koneksi ke server: " + error.message);
        }
    };

    // 🔹 Fungsi bantu format tanggal
    const formatTanggal = (tanggal) => {
        if (!tanggal) return "-";
        const d = new Date(tanggal);
        return d.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <PopupWrapper title={kamar.nama_kamar} onClose={onClose}>
            {loading ? (
                <p className="text-gray-500 text-center">Memuat data...</p>
            ) : penyewa ? (
                <div className="space-y-2 text-gray-800">
                    <p><b>Nama:</b> {penyewa.nama}</p>
                    <p><b>Telepon:</b> {penyewa.no_telp}</p>
                    <p><b>Tanggal Sewa:</b> {formatTanggal(penyewa.tanggal_sewa)}</p>
                    <p><b>Lama Tinggal:</b> {penyewa.lama_tinggal} bulan</p>

                    <div className="flex flex-wrap justify-end gap-2 mt-4">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-400 text-white rounded"
                        >
                            Tutup
                        </button>
                        <button
                            onClick={() => setEditOpen(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded"
                        >
                            Edit Data
                        </button>
                        <button
                            onClick={handleKosongkan}
                            className="px-4 py-2 bg-red-600 text-white rounded"
                        >
                            Kosongkan
                        </button>
                    </div>
                </div>
            ) : (
                <p className="text-gray-500 text-center">Tidak ada data penyewa.</p>
            )}

            {/* ✅ Popup Edit Penyewa */}
            {editOpen && (
                <PopupEdit
                    penyewa={penyewa}
                    onClose={() => setEditOpen(false)}
                    onSaved={() => {
                        setEditOpen(false);
                        onUpdated();
                    }}
                />
            )}
        </PopupWrapper>
    );
}
