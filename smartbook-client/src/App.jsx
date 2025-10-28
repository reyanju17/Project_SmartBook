import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";

export default function App() {
    const [sidebarVisible, setSidebarVisible] = useState(false);
    const [lantaiAktif, setLantaiAktif] = useState(1); // 🧩 Tambah state lantai aktif

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar onMenuClick={() => setSidebarVisible(!sidebarVisible)} />

            <Sidebar
                visible={sidebarVisible}
                activeLantai={lantaiAktif}
                onSelectLantai={(lantai) => {
                    setLantaiAktif(lantai);
                    setSidebarVisible(false);
                }}
                onClose={() => setSidebarVisible(false)} // 🔹 tambahkan ini
            />


            {/* Kirim lantai aktif ke Dashboard */}
            <Dashboard lantai={lantaiAktif} />
        </div>
    );
}
