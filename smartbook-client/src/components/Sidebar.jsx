import { Home, Layers } from "lucide-react";

export default function Sidebar({ visible, onSelectLantai, onClose }) {
    return (
        <>
            {/* Overlay gelap transparan */}
            {visible && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300"
                ></div>
            )}

            {/* Sidebar utama */}
            <aside
                className={`fixed top-0 right-0 h-full w-60 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
                    visible ? "translate-x-0" : "translate-x-full"
                }`}
            >
                {/* Header */}
                <div className="flex items-center gap-2 px-5 py-4 bg-blue-600 text-white shadow-md">
                    <Layers size={20} />
                    <h3 className="font-semibold text-lg">Pilih Lantai</h3>
                </div>

                {/* Daftar Lantai */}
                <div className="p-5 space-y-3">
                    {[1, 2, 3].map((lantai) => (
                        <button
                            key={lantai}
                            onClick={() => {
                                onSelectLantai(lantai);
                                onClose();
                            }}
                            className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-700 hover:scale-[1.02] transition-all duration-200 shadow-sm"
                        >
                            <Home size={16} />
                            Lantai {lantai}
                        </button>
                    ))}
                </div>
            </aside>
        </>
    );
}
