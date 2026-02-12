# SMTP Email Tester

Aplikasi sederhana untuk testing koneksi dan pengiriman email SMTP.

## 📋 Fitur

- ✅ Test koneksi SMTP
- ✅ Kirim email test
- ✅ Support SSL/TLS
- ✅ Validasi kredensial SMTP
- ✅ UI yang user-friendly
- ✅ Support berbagai SMTP provider (Gmail, Office365, Mailgun, SendGrid, dll)

## 🚀 Cara Instalasi

### 1. Install Node.js

Pastikan Node.js sudah terinstall di komputer Anda. Download di: https://nodejs.org/

### 2. Install Dependencies

```bash
npm install
```

### 3. Jalankan Server

```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

### 4. Buka Aplikasi

Buka browser dan akses: `http://localhost:3000/smtp-tester.html`

## 📝 Cara Menggunakan

### 1. Isi Konfigurasi SMTP

- **SMTP Host**: Contoh `smtp.gmail.com`, `smtp.office365.com`, `smtp.mailgun.org`
- **Port**: 587 (TLS) atau 465 (SSL)
- **SMTP Username**: Username SMTP Anda (bisa berupa email atau username khusus seperti `cmlegjodz1ghlqq07tp5ufxxb`)
- **Password**: Password atau App Password
- **SSL**: Centang jika menggunakan port 465

### 2. Test Koneksi (Opsional)

Klik tombol **"Test Koneksi SMTP"** untuk memverifikasi kredensial SMTP Anda sebelum mengirim email.

### 3. Isi Detail Email

- **Dari (From)**: Email pengirim
- **Nama Pengirim**: Nama yang akan muncul sebagai pengirim
- **Kepada (To)**: Email penerima
- **Subject**: Judul email
- **Pesan**: Isi email

### 4. Kirim Email

Klik tombol **"Kirim Email Test"** untuk mengirim email.

## 🔧 Konfigurasi SMTP Provider Populer

### Gmail

```
Host: smtp.gmail.com
Port: 587 (TLS) atau 465 (SSL)
Username: your-email@gmail.com
Password: App Password (bukan password Gmail biasa)
```

**Cara mendapatkan App Password Gmail:**

1. Buka https://myaccount.google.com/security
2. Aktifkan "2-Step Verification"
3. Buat "App Password" di https://myaccount.google.com/apppasswords
4. Gunakan password 16 digit yang digenerate

### Office365 / Outlook

```
Host: smtp.office365.com
Port: 587
Username: your-email@outlook.com
Password: Password Outlook Anda
```

### Mailgun

```
Host: smtp.mailgun.org
Port: 587
Username: postmaster@your-domain.mailgun.org
Password: Your Mailgun SMTP Password
```

### SendGrid

```
Host: smtp.sendgrid.net
Port: 587
Username: apikey
Password: Your SendGrid API Key
```

### Custom SMTP

Untuk SMTP custom dengan username seperti `cmlegjodz1ghlqq07tp5ufxxb`:

```
Host: [SMTP host dari provider Anda]
Port: 587 atau 465
Username: cmlegjodz1ghlqq07tp5ufxxb (username SMTP Anda)
Password: [Password SMTP Anda]
```

## 🛠️ Troubleshooting

### Email tidak terkirim

1. Pastikan kredensial SMTP benar
2. Cek firewall tidak memblokir port SMTP
3. Untuk Gmail, pastikan menggunakan App Password bukan password biasa
4. Cek apakah SMTP provider Anda memerlukan whitelist IP

### Error "Cannot connect to server"

1. Pastikan server Node.js sudah berjalan (`npm start`)
2. Cek apakah port 3000 tidak digunakan aplikasi lain
3. Buka http://localhost:3000/api/health untuk cek status server

### SSL/TLS Error

1. Gunakan port 587 untuk TLS
2. Gunakan port 465 untuk SSL
3. Jangan centang SSL jika menggunakan port 587

## 📦 Dependencies

- **express**: Web framework
- **nodemailer**: Library untuk mengirim email
- **cors**: Enable CORS
- **body-parser**: Parse request body

## 📄 Struktur File

```
smtp-email-tester/
├── smtp-tester.html    # Frontend aplikasi
├── server.js           # Backend Node.js
├── package.json        # Dependencies
└── README.md          # Dokumentasi
```

## ⚠️ Catatan Keamanan

- **JANGAN** expose kredensial SMTP Anda secara public
- Aplikasi ini untuk testing purposes saja
- Untuk production, gunakan environment variables untuk kredensial
- Jangan commit file yang berisi kredensial ke Git

## 📞 Support

Jika mengalami masalah, cek:

1. Console browser (F12) untuk error di frontend
2. Terminal/CMD untuk error di backend
3. Log email provider Anda untuk status pengiriman

## 📜 License

MIT License - Bebas digunakan dan dimodifikasi
