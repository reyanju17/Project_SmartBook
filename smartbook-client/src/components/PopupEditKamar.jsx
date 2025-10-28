import { useState } from "react";
import PopupWrapper from "./PopupWrapper";

export default function PopupEditKamar({ kamar, onClose, onSaved }) {
    const [namaKamar, setNamaKamar] = useState(kamar.nama_kamar);
    const [lantai, setLantai] = useState(kamar.lantai);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/kamar/${kamar.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nama_kamar: namaKamar, lantai }),
            });

            const result = await res.json();

            if (res.ok) {
                alert(result.message || "✅ Data kamar berhasil diperbarui!");
                onSaved();
                onClose();
            } else {
                alert(result.message || "❌ Gagal update kamar!");
            }
        } catch (err) {
            alert("❌ Gagal menghubungi server: " + err.message);
        }
    };

    return (
        <PopupWrapper title={`Edit ${kamar.nama_kamar}`} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Nama Kamar</label>
                    <input
                        type="text"
                        value={namaKamar}
                        onChange={(e) => setNamaKamar(e.target.value)}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Lantai</label>
                    <select
                        value={lantai}
                        onChange={(e) => setLantai(e.target.value)}
                        className="w-full border p-2 rounded"
                        required
                    >
                        <option value="1">Lantai 1</option>
                        <option value="2">Lantai 2</option>
                        <option value="3">Lantai 3</option>
                    </select>
                </div>

                <div className="flex justify-end gap-2">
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
        </PopupWrapper>
    );
}
