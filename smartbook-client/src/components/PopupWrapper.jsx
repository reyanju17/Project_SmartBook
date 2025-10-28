export default function PopupWrapper({ title, children, onClose }) {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 animate-fadeIn">
            {/* Overlay klik luar popup untuk tutup */}
            <div
                className="absolute inset-0"
                onClick={onClose}
            ></div>

            {/* Isi popup */}
            <div
                className="relative bg-white rounded-2xl shadow-2xl w-96 p-6 transform transition-all duration-300 scale-100 hover:scale-[1.01]"
                onClick={(e) => e.stopPropagation()} // biar klik isi popup gak nutup
            >
                {/* Header */}
                <div className="flex justify-between items-center mb-4 border-b pb-2">
                    <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-red-500 text-lg font-bold transition"
                    >
                        ✕
                    </button>
                </div>

                {/* Body */}
                <div className="text-gray-700">{children}</div>
            </div>
        </div>
    );
}
