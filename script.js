// Halaman login

document.addEventListener('DOMContentLoaded', () => {
  // Ambil elemen form & input
  const loginForm = document.getElementById('loginForm');
  const inputEmail = document.getElementById('email');
  const inputPassword = document.getElementById('password');

  if (typeof dataPengguna === 'undefined' || !Array.isArray(dataPengguna)) {
    window.dataPengguna = [
      { email: 'admin@gmail.com', password: '12345', nama: 'Admin Kampus' },
      { email: 'mahasiswa@gmail.com', password: 'abcd', nama: 'Mahasiswa Informatika' }
    ];
    console.info('dataPengguna tidak ditemukan, menggunakan data contoh.');
  }

  if (!loginForm || !inputEmail || !inputPassword) {
    console.error('Elemen form atau input tidak ditemukan. Periksa ID "loginForm", "email", dan "password" di HTML.');
    return;
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = inputEmail.value.trim();
    const password = inputPassword.value.trim();

    // Validasi singkat
    if (!email || !password) {
      Swal.fire({
        title: 'Input belum lengkap',
        text: 'Isi email dan password terlebih dahulu.',
        icon: 'warning',
        confirmButtonColor: '#1b6dc1',
        confirmButtonText: 'OK'
      });
      return;
    }

    // tampilkan loading SweetAlert
    Swal.fire({
      title: 'Memproses Login...',
      text: 'Mohon tunggu',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    // simulasi delay (misal menunggu respon server)
    await new Promise((r) => setTimeout(r, 1000));

    // cek user
    const user = window.dataPengguna.find(u => u.email === email && u.password === password);

    if (user) {
      // simpan data penting di localStorage
      try {
        localStorage.setItem('namaUser', user.nama);
      } catch (err) {
        console.warn('LocalStorage mungkin tidak tersedia:', err);
      }

      Swal.fire({
        title: 'Login Berhasil!',
        html: `Selamat datang, <b>${user.nama}</b>`,
        icon: 'success',
        confirmButtonColor: '#e8b082',
        confirmButtonText: 'Lanjutkan',
        timer: 2000,
        timerProgressBar: true
      }).then(() => {
        // arahkan ke dashboard (ganti jika perlu)
        window.location.href = 'dashboard.html';
      });

    } else {
      Swal.fire({
        title: 'Login Gagal',
        text: 'Email atau password salah. Coba lagi.',
        icon: 'error',
        confirmButtonColor: '#1b6dc1',
        confirmButtonText: 'OK'
      }).then(() => {
        // opsi: bersihkan field password saja
        inputPassword.value = '';
        inputPassword.focus();
      });
    }
  });

  // Optional: Enter di field password juga submit (form sudah menangani ini),
  // tapi tambahkan small UX: tekan Enter pada email fokus ke password
  inputEmail.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      inputPassword.focus();
    }
  });
});


// Pop up untuk lupa password dan buat akun baru
const forgetLink = document.getElementById('forgetLink');
const registerLink = document.getElementById('registerLink');
if (forgetLink) {
    forgetLink.addEventListener('click', () => {
        Swal.fire({
            title: 'Lupa Password?',
            text: 'Silakan hubungi admin UT untuk reset password.',
            icon: 'info'
        });
    });
}
if (registerLink) {
    registerLink.addEventListener('click', () => {
        Swal.fire({
            title: 'Buat Akun Baru',
            text: 'Kunjungi laman MyUT untuk membuat akun baru.',
            icon: 'question'
        });
    });
}


// Halaman dashboard
// === Dashboard Interaktif SITTA-UT ===

// === GREETING (sambutan pengguna) ===
const greeting = document.getElementById('greeting');

if (greeting) {
    const namaUser = localStorage.getItem('namaUser');
    const hour = new Date().getHours();
    let timeOfDay;

    if (hour < 11) {
        timeOfDay = 'Selamat Pagi';
    } else if (hour < 15) {
        timeOfDay = 'Selamat Siang';
    } else if (hour < 19) {
        timeOfDay = 'Selamat Sore';
    } else {
        timeOfDay = 'Selamat Malam';
    }

    // Animasi teks sambutan
    const message = namaUser
        ? `${timeOfDay}, ${namaUser}! 🌞\nSelamat datang di Dashboard SITTA-UT`
        : `${timeOfDay}! 🌞`;

    let i = 0;
    greeting.textContent = '';
    const typingEffect = setInterval(() => {
        greeting.textContent += message.charAt(i);
        i++;
        if (i >= message.length) clearInterval(typingEffect);
    }, 50);
}

// === LOGOUT BUTTON HANDLER ===
const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('mouseenter', () => {
    logoutBtn.style.transform = 'scale(1.1)';
    logoutBtn.style.transition = '0.3s';
});
logoutBtn.addEventListener('mouseleave', () => {
    logoutBtn.style.transform = 'scale(1)';
});

logoutBtn.addEventListener('click', () => {
    Swal.fire({
        title: 'Yakin ingin logout?',
        text: 'Anda akan keluar dari sistem dan kembali ke halaman login.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Ya, Logout',
        cancelButtonText: 'Batal',
        background: '#0b1e33',
        color: '#fff',
        backdrop: `
            rgba(0,0,0,0.7)
            url("https://media.tenor.com/On7kvXhzml4AAAAj/loading-gif.gif")
            center top
            no-repeat
        `
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('namaUser');
            Swal.fire({
                title: 'Logout Berhasil!',
                text: 'Anda telah keluar dari Dashboard SITTA-UT.',
                icon: 'success',
                background: '#0b1e33',
                color: '#fff',
                confirmButtonColor: '#ffcc00',
                confirmButtonText: 'Kembali ke Login',
                showClass: {
                    popup: 'animate__animated animate__fadeInDown'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOutUp'
                }
            }).then(() => {
                window.location.href = 'login.html';
            });
        }
    });
});

// === BONUS: Efek hover untuk card dashboard ===
const cards = document.querySelectorAll('.card');
cards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.05)';
        card.style.transition = '0.3s';
        card.style.boxShadow = '0 8px 25px rgba(255, 204, 0, 0.4)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
    });
});

// === BONUS: Efek masuk dashboard ===
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Halaman tracking
// === TRACKING PENGIRIMAN SITTA UT ===
const findBtn = document.getElementById('findBtn');
if (findBtn) {
  findBtn.addEventListener('click', () => {
    const doNumber = document.getElementById('inputDO').value.trim();
    const resultContainer = document.getElementById('trackingResult');

    // Efek animasi loading kecil
    resultContainer.innerHTML = `
      <div style="text-align:center; padding:30px;">
        <i class="fa fa-spinner fa-spin" style="font-size:24px; color:#e8b082;"></i>
        <p style="margin-top:10px; color:#555;">Mencari data pengiriman...</p>
      </div>
    `;

    // Simulasi delay agar terasa alami
    setTimeout(() => {
      if (!doNumber) {
        Swal.fire({
          title: 'Nomor DO Kosong',
          text: 'Masukkan Nomor DO terlebih dahulu.',
          icon: 'warning',
          confirmButtonColor: '#e8b082',
          background: '#fffaf3'
        });
        resultContainer.innerHTML = '';
        return;
      }

      const data = dataTracking[doNumber];
      if (!data) {
        Swal.fire({
          title: 'Data Tidak Ditemukan',
          text: `Nomor DO ${doNumber} tidak tersedia dalam sistem.`,
          icon: 'error',
          confirmButtonColor: '#e8b082',
          background: '#fffaf3'
        });
        resultContainer.innerHTML = `
          <div class="tracking-card animate__animated animate__fadeInUp" style="text-align:center;">
            <i class="fa fa-exclamation-circle" style="font-size:30px; color:#d9534f;"></i>
            <p style="margin-top:10px;">Nomor DO <b>${doNumber}</b> tidak ditemukan.</p>
          </div>
        `;
        return;
      }

      // === Warna status otomatis ===
      let statusColor = '';
      if (data.status.toLowerCase().includes('terkirim')) statusColor = 'green';
      else if (data.status.toLowerCase().includes('proses')) statusColor = 'orange';
      else if (data.status.toLowerCase().includes('tunda')) statusColor = 'red';
      else statusColor = '#555';

      // === Template Riwayat Perjalanan ===
      let perjalananHTML = '';
      data.perjalanan.forEach((item, i) => {
        perjalananHTML += `
          <li class="timeline-item animate__animated animate__fadeInUp" style="animation-delay:${i * 0.1}s;">
            <div class="timeline-dot"></div>
            <div class="timeline-info">
              <span class="timeline-time">${item.waktu}</span>
              <p class="timeline-text">${item.keterangan}</p>
            </div>
          </li>`;
      });

      // === Template Hasil Tracking ===
      resultContainer.innerHTML = `
        <div class="tracking-card animate__animated animate__fadeInUp" style="border-top:5px solid ${statusColor};">
          <h3 style="color:#293038; text-align:center; margin-bottom:15px;">
            <i class="fa fa-truck" style="color:${statusColor};"></i> Detail Pengiriman
          </h3>
          <div class="tracking-info">
            <p><b>Nomor DO:</b> ${data.nomorDO}</p>
            <p><b>Nama Penerima:</b> ${data.nama}</p>
            <p><b>Status:</b> <span class="status" style="color:${statusColor}; font-weight:bold;">${data.status}</span></p>
            <p><b>Ekspedisi:</b> ${data.ekspedisi}</p>
            <p><b>Tanggal Kirim:</b> ${data.tanggalKirim}</p>
            <p><b>Kode Paket:</b> ${data.paket}</p>
            <p><b>Total Pembayaran:</b> ${data.total}</p>
          </div>

          <h4 style="margin-top:25px;">Riwayat Perjalanan</h4>
          <ul class="timeline">
            ${perjalananHTML}
          </ul>
        </div>
      `;

      // === Pop-up notifikasi sukses ===
      Swal.fire({
        title: 'Data Ditemukan!',
        text: `Nomor DO ${data.nomorDO} berhasil ditemukan.`,
        icon: 'success',
        confirmButtonColor: '#e8b082',
        background: '#fffaf3'
      });
    }, 600);
  });
}

// === Efek Hover Tombol Cari ===
findBtn.addEventListener('mouseenter', () => {
  findBtn.style.backgroundColor = '#f5c598';
  findBtn.style.transform = 'scale(1.05)';
  findBtn.style.transition = '0.3s ease';
});
findBtn.addEventListener('mouseleave', () => {
  findBtn.style.backgroundColor = '#e8b082';
  findBtn.style.transform = 'scale(1)';
});

// === Animasi Halaman saat load ===
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 1s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 150);
});

// Halaman informasi stok bahan ajar
if (typeof dataBahanAjar !== "undefined") {
    const tbody = document.querySelector("#tabelStok tbody");
    const form = document.getElementById("formTambah");
    const coverInput = document.getElementById("cover");

    // Fungsi render tabel stok
    const renderTable = () => {
        tbody.innerHTML = "";
        dataBahanAjar.forEach((item, index) => {
            const row = document.createElement("tr");
            row.style.opacity = 0;
            row.style.transform = "translateY(10px)";

            row.innerHTML = `
                <td>${item.kodeBarang}</td>
                <td>${item.namaBarang}</td>
                <td><b>${item.stok}</b></td>
                <td>${item.kodeLokasi}</td>
                <td>
                    <img src="${item.cover}" alt="cover" style="max-width:70px; border-radius:8px;">
                </td>
            `;

            tbody.appendChild(row);

            // Animasi muncul halus
            setTimeout(() => {
                row.style.transition = "all 0.4s ease";
                row.style.opacity = 1;
                row.style.transform = "translateY(0)";
            }, 100 * index);
        });
    };

    renderTable();

    // Preview cover ketika dipilih
    coverInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const previewUrl = URL.createObjectURL(file);
            Swal.fire({
                title: "Preview Cover",
                html: `<img src="${previewUrl}" alt="Preview" style="max-width:100%; border-radius:10px;">`,
                showConfirmButton: false,
                showCloseButton: true,
                background: "#f8faff",
            });
        }
    });

    // Event submit form
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const kodeBarang = document.getElementById("kode").value.trim();
        const namaBarang = document.getElementById("nama").value.trim();
        const stok = document.getElementById("stok").value.trim();
        const kodeLokasi = document.getElementById("lokasi").value.trim();
        const coverFile = coverInput.files[0];

        // Validasi input
        if (!kodeBarang || !namaBarang || !stok || !kodeLokasi || !coverFile) {
            Swal.fire({
                title: "Input Tidak Lengkap",
                text: "Harap isi semua kolom sebelum menambah data.",
                icon: "warning",
                confirmButtonColor: "#003366",
            });
            return;
        }

        // Buat URL lokal sementara agar langsung tampil di tabel
        const coverPath = URL.createObjectURL(coverFile);

        // Tambahkan data baru
        dataBahanAjar.push({
            kodeBarang,
            namaBarang,
            stok,
            kodeLokasi,
            cover: coverPath,
        });

        // Render ulang tabel
        renderTable();

        // Notifikasi sukses
        Swal.fire({
            icon: "success",
            title: "Data Ditambahkan!",
            text: `Stok bahan ajar "${namaBarang}" berhasil ditambahkan.`,
            showConfirmButton: false,
            timer: 2000,
            background: "#f0f7ff",
            iconColor: "#003366",
        });

        // Reset form
        form.reset();
    });
}
