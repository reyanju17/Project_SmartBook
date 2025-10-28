import { useState } from "react";
import PopupWrapper from "./PopupWrapper";

export default function PopupForm({ kamar, onClose, onSaved }) {
    const [formData, setFormData] = useState({
        nama: "",
        no_telp: "",
        tanggal_sewa: "",
        lama_tinggal: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validasi dasar
        if (!formData.nama || !formData.no_telp || !formData.tanggal_sewa || !formData.lama_tinggal) {
            alert("❗ Semua field wajib diisi!");
            return;
        }

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/penyewa`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    id_kamar: kamar.id,
                }),
            });

            const result = await res.json();

            if (res.ok) {
                alert(result.message || "✅ Penghuni berhasil ditambahkan!");
                onSaved();
                onClose();
            } else {
                alert("❌ Gagal menambah penghuni: " + (result.message || "Error tidak diketahui."));
            }
        } catch (error) {
            alert("❌ Error koneksi ke server: " + error.message);
        }
    };

    return (
        <PopupWrapper title={`Isi Data untuk ${kamar.nama_kamar}`} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nama Penyewa
                    </label>
                    <input
                        type="text"
                        name="nama"
                        placeholder="Masukkan nama penyewa"
                        value={formData.nama}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nomor Telepon
                    </label>
                    <input
                        type="text"
                        name="no_telp"
                        placeholder="08xxxxxxxxx"
                        value={formData.no_telp}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tanggal Sewa
                    </label>
                    <input
                        type="date"
                        name="tanggal_sewa"
                        value={formData.tanggal_sewa}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Lama Tinggal (bulan)
                    </label>
                    <input
                        type="number"
                        name="lama_tinggal"
                        placeholder="Contoh: 6"
                        value={formData.lama_tinggal}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                    />
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg transition"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
                    >
                        Simpan
                    </button>
                </div>
            </form>
        </PopupWrapper>
    );

}
