// public/script.js (perbaikan lengkap)
let semuaKamar = []; // simpan semua kamar
let kamarAktif = null;

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('gridKamar');
    const sidebar = document.getElementById('sidebar');
    const burger = document.getElementById('burger');

    // overlay
    const overlay = document.createElement('div');
    overlay.id = 'overlay';
    document.body.appendChild(overlay);

    // popup elements
    const popupForm = document.getElementById('popupForm');
    const form = document.getElementById('formPenyewa');
    const cancelForm = document.getElementById('cancelForm');

    const popupDetail = document.getElementById('popupDetail');
    const closeDetail = document.getElementById('closeDetail');

    // helper date format
    function toInputDate(dateStr) {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        if (isNaN(d)) return '';
        // yyyy-mm-dd
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }
    function prettyDate(dateStr) {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        if (isNaN(d)) return '';
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return d.toLocaleDateString(undefined, options); // e.g. 23 Oct 2025 (locale aware)
    }

    // generate sidebar buttons from data
    function generateSidebar(data) {
        sidebar.innerHTML = '<h3>Pilih Lantai</h3>';
        const uniqueLantai = [...new Set(data.map(k => k.lantai))].sort((a,b) => a-b);
        uniqueLantai.forEach(l => {
            const btn = document.createElement('button');
            btn.className = 'lantai-btn';
            btn.dataset.lantai = l;
            btn.textContent = `Lantai ${l}`;
            sidebar.appendChild(btn);
        });
    }

    // fetch rooms
    async function loadKamar() {
        try {
            const res = await fetch('/api/kamar');
            const data = await res.json();
            semuaKamar = data || [];
            renderKamar(semuaKamar);
            generateSidebar(semuaKamar);
        } catch (err) {
            console.error('Gagal ambil kamar:', err);
        }
    }

    // render grid — setiap .kamar mendapat data-id sehingga event delegation bisa digunakan
    function renderKamar(kamarList) {
        grid.innerHTML = '';
        if (!kamarList || kamarList.length === 0) {
            grid.innerHTML = '<p>Tidak ada kamar di lantai ini.</p>';
            return;
        }

        kamarList.forEach(kamar => {
            const el = document.createElement('div');
            el.classList.add('kamar', kamar.status === 'terisi' ? 'terisi' : 'kosong');
            el.dataset.id = kamar.id;        // penting: data id
            el.dataset.status = kamar.status;
            el.dataset.lantai = kamar.lantai;
            // tampilkan nama
            el.innerHTML = `<div class="kamar-title">${kamar.nama_kamar}</div>`;
            grid.appendChild(el);
        });
    }

    // event delegation untuk klik kamar: cukup 1 listener untuk semua kartu
    grid.addEventListener('click', async (ev) => {
        const el = ev.target.closest('.kamar');
        if (!el) return;
        const id = el.dataset.id;
        const status = el.dataset.status;

        // cari data kamar
        const kamar = semuaKamar.find(k => String(k.id) === String(id));
        if (!kamar) return;

        kamarAktif = kamar;

        if (status === 'kosong') {
            // open form popup, set tanggal default ke hari ini
            // isi input kosong atau default
            document.getElementById('nama').value = '';
            document.getElementById('no_telp').value = '';
            document.getElementById('tanggal_sewa').value = toInputDate(new Date());
            document.getElementById('lama_tinggal').value = '';
            popupForm.classList.add('show');
        } else {
            // load penyewa dari backend dan tampilkan detail popup
            try {
                const res = await fetch(`/api/penyewa?kamar=${id}`);
                const data = await res.json();
                if (!data) {
                    alert('Data penghuni tidak ditemukan.');
                    return;
                }
                document.getElementById('detailNama').textContent = `Nama: ${data.nama}`;
                document.getElementById('detailTelp').textContent = `Telepon: ${data.no_telp}`;
                document.getElementById('detailTanggal').textContent = `Tanggal Sewa: ${prettyDate(data.tanggal_sewa)}`;
                document.getElementById('detailLama').textContent = `Lama Tinggal: ${data.lama_tinggal} bulan`;
                popupDetail.classList.add('show');
            } catch (err) {
                console.error('Gagal ambil penyewa:', err);
                alert('Gagal ambil data penghuni.');
            }
        }
    });

    // burger toggle
    burger.addEventListener('click', () => {
        sidebar.classList.toggle('show');
        overlay.classList.toggle('show');
        burger.classList.toggle('active');
    });
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('show');
        overlay.classList.remove('show');
        burger.classList.remove('active');
    });

    // sidebar buttons (delegation)
    sidebar.addEventListener('click', (e) => {
        if (!e.target.classList.contains('lantai-btn')) return;
        const lantai = e.target.dataset.lantai;
        sidebar.classList.remove('show');
        overlay.classList.remove('show');
        burger.classList.remove('active');

        document.querySelectorAll('.lantai-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        const filtered = semuaKamar.filter(k => String(k.lantai) === String(lantai));
        renderKamar(filtered);
    });

    // submit pendaftaran
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!kamarAktif) {
            alert('Kamar tidak terpilih.');
            return;
        }

        const payload = {
            nama: document.getElementById('nama').value.trim(),
            no_telp: document.getElementById('no_telp').value.trim(),
            tanggal_sewa: document.getElementById('tanggal_sewa').value,
            lama_tinggal: document.getElementById('lama_tinggal').value,
            id_kamar: kamarAktif.id
        };

        try {
            const res = await fetch('/api/penyewa', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await res.json();
            alert(result.message || 'Berhasil menambahkan penyewa.');
            popupForm.classList.remove('show');
            form.reset();
            // update local data tanpa reload (lebih smooth): ubah status di semuaKamar lalu rerender
            const idx = semuaKamar.findIndex(k => String(k.id) === String(kamarAktif.id));
            if (idx !== -1) {
                semuaKamar[idx].status = 'terisi';
            }
            renderKamar(semuaKamar);
        } catch (err) {
            console.error('Gagal tambah penyewa:', err);
            alert('Gagal menambah penyewa.');
        }
    });

    // cancel form
    cancelForm.addEventListener('click', () => {
        popupForm.classList.remove('show');
        form.reset();
    });

    // close detail
    closeDetail.addEventListener('click', () => {
        popupDetail.classList.remove('show');
    });

    // ✅ Kosongkan kamar (ubah status jadi kosong)
    const btnKosongkan = document.getElementById('kosongkanKamar');
    btnKosongkan.addEventListener('click', async () => {
        if (!kamarAktif) return alert('Tidak ada kamar aktif.');

        const konfirmasi = confirm(`Yakin ingin mengosongkan ${kamarAktif.nama_kamar}?`);
        if (!konfirmasi) return;

        try {
            const res = await fetch(`/api/kamar/${kamarAktif.id}/kosongkan`, {
                method: 'PATCH',
            });
            const data = await res.json();

            alert(data.message || 'Kamar berhasil dikosongkan.');
            popupDetail.classList.remove('show');

            // update status di memory (supaya langsung berubah warna tanpa reload)
            const idx = semuaKamar.findIndex(k => k.id === kamarAktif.id);
            if (idx !== -1) semuaKamar[idx].status = 'kosong';
            renderKamar(semuaKamar);
        } catch (err) {
            console.error(err);
            alert('Gagal mengosongkan kamar.');
        }
    });

    // initial load
    loadKamar();
});
