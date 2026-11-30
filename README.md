# GSLC Part A - Selenium Login Test

Script automasi login ke https://www.saucedemo.com/ menggunakan Selenium WebDriver dan TypeScript.

## Prasyarat

- Node.js versi 22 atau lebih baru
- Google Chrome

## Cara menjalankan

1. Clone repository dan masuk ke foldernya.

   ```bash
   git clone <url-repository>
   cd <nama-folder>
   ```

2. Install semua dependency.

   ```bash
   npm install
   ```

3. Jalankan script.

   ```bash
   npx tsx src/index.ts
   ```

Chrome akan terbuka otomatis, mengisi form login, lalu menjalankan verifikasi. Hasilnya tampil di terminal sebagai `HASIL TEST: PASS` atau `HASIL TEST: FAIL`.
