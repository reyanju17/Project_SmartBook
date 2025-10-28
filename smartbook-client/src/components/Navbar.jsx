export default function Navbar({ onMenuClick }) {
    return (
        <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg px-6 py-4 flex justify-between items-center relative z-50">
            {/* Logo + Judul */}
            <div className="flex items-center space-x-2">
                <div className="bg-white/20 rounded-full p-2">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-6 h-6 text-white"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125a.375.375 0 00.375.375h5.25v-4.125a.375.375 0 01.375-.375h3.75a.375.375 0 01.375.375v4.125h5.25a.375.375 0 00.375-.375V9.75M8.25 21h7.5"
                        />
                    </svg>
                </div>
                <h1 className="absolute left-1/2 transform -translate-x-1/2 font-bold text-lg md:text-xl tracking-wide select-none">
                    Kost Betah
                </h1>
            </div>

            {/* Tombol Burger */}
            <button
                onClick={onMenuClick}
                className="flex flex-col justify-between w-6 h-5 group focus:outline-none hover:opacity-80 transition"
                aria-label="Toggle Menu"
            >
                <span className="block w-full h-0.5 bg-white rounded group-hover:translate-y-[2px] transition-transform"></span>
                <span className="block w-full h-0.5 bg-white rounded group-hover:opacity-80"></span>
                <span className="block w-full h-0.5 bg-white rounded group-hover:-translate-y-[2px] transition-transform"></span>
            </button>
        </header>
    );
}
