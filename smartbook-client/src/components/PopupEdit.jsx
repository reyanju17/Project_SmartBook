import { useState } from "react";

export function PopupEdit({penyewa, onClose, onSaved}) {
    const [formData, setFormData] = useState({
        nama: penyewa.nama || "",
        no_telp: penyewa.no_telp || "",
        tanggal_sewa: penyewa.tanggal_sewa
            ? penyewa.tanggal_sewa.split("T")[0]
            : "",
        lama_tinggal: penyewa.lama_tinggal || "",
    });

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/api/penyewa/${penyewa.id}`,
                {
                    method: "PUT",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify(formData),
                }
            );

            if (res.ok) {
                alert("✅ Data penyewa berhasil diperbarui!");
                onSaved();
                onClose();
            } else {
                const err = await res.text();
                alert("❌ Gagal memperbarui data: " + err);
            }
        } catch (error) {
            alert("❌ Error koneksi ke server: " + error.message);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96 animate-fadeIn">
                <h2 className="text-xl font-semibold mb-4">Edit Data Penyewa</h2>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        type="text"
                        name="nama"
                        placeholder="Nama Penyewa"
                        value={formData.nama}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                    <input
                        type="text"
                        name="no_telp"
                        placeholder="Nomor Telepon"
                        value={formData.no_telp}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                    <input
                        type="date"
                        name="tanggal_sewa"
                        value={formData.tanggal_sewa}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                    <input
                        type="number"
                        name="lama_tinggal"
                        placeholder="Lama Tinggal (bulan)"
                        value={formData.lama_tinggal}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                    <div className="flex justify-end space-x-2 mt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-400 text-white rounded"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded"
                        >
                            Simpan Perubahan
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
