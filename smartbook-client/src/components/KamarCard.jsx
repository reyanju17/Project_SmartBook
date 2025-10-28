import { User, DoorOpen, Pencil, Trash2 } from "lucide-react";

export default function KamarCard({ kamar, onClick, onEdit, onDelete }) {
    const isTerisi = kamar.status === "terisi";

    return (
        <div
            onClick={() => onClick(kamar)}
            className={`relative cursor-pointer rounded-xl shadow-md p-6 text-center font-semibold text-white transition-all duration-200 hover:scale-105 ${
                isTerisi
                    ? "bg-gradient-to-br from-red-500 to-red-700 hover:shadow-red-300"
                    : "bg-gradient-to-br from-green-500 to-green-700 hover:shadow-green-300"
            }`}
        >
            {/* 🔹 Tombol Edit & Hapus di pojok kanan atas */}
            <div className="absolute top-2 right-2 flex gap-1">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onEdit(kamar);
                    }}
                    className="p-1 bg-yellow-400 hover:bg-yellow-500 rounded text-white shadow"
                >
                    <Pencil size={14} />
                </button>

                <button
                    onClick={async (e) => {
                        e.stopPropagation();
                        if (confirm(`Hapus ${kamar.nama_kamar}?`)) {
                            const res = await fetch(
                                `${import.meta.env.VITE_API_URL}/api/kamar/${kamar.id}`,
                                { method: "DELETE" }
                            );
                            const data = await res.json();
                            alert(data.message || "Kamar dihapus");
                            onDelete();
                        }
                    }}
                    className="p-1 bg-black/70 hover:bg-black text-white rounded shadow"
                >
                    <Trash2 size={14} />
                </button>
            </div>

            {/* 🔹 Isi kartu */}
            <div className="flex flex-col items-center gap-2">
                {isTerisi ? (
                    <User size={28} className="opacity-90" />
                ) : (
                    <DoorOpen size={28} className="opacity-90" />
                )}
                <h3 className="text-lg font-bold">{kamar.nama_kamar}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-white/20 text-white">
                    {isTerisi ? "Terisi" : "Kosong"}
                </span>
            </div>
        </div>
    );
}
