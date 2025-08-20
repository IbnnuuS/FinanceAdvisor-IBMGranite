# Finance Advisor - IBMGranite

<img src="https://www.svgrepo.com/show/502429/finance.svg" alt="Finance Advisor Banner" width="150"/>

**Finance Advisor - IBMGranite** adalah aplikasi web berbasis AI yang membantu Anda mengelola keuangan pribadi dengan insight, rekomendasi, dan visualisasi data yang interaktif.

---

## 🔹 Fitur Utama

- **Input Data Keuangan**
  - Pemasukan bulanan
  - Pengeluaran per kategori: Makanan, Transportasi, Hiburan, Lain-lain
  - Tabungan & Investasi
  - Tujuan finansial (opsional)

- **Analisis AI Otomatis**
  - Rekomendasi budget mingguan/bulanan
  - Prediksi tabungan akhir bulan/tahun
  - Saran optimasi pengeluaran

- **Visualisasi Interaktif**
  - Grafik pengeluaran & tabungan dengan Chart.js/Recharts
  - Insight AI & summary kondisi keuangan

---

## 🔹 Stack Teknologi

| Komponen    | Teknologi                               |
|-------------|-----------------------------------------|
| **Frontend** | Next.js, Bootstrap 5.3                 |
| **Backend**  | Next.js API route / Node.js server     |
| **AI Model** | IBM Granite 3.3 8B Instruct (Replicate)|
| **Grafik**   | Chart.js / Recharts                    |

---

## 🔹 Alur Aplikasi

1. **Akses Web**
   - User langsung input data keuangan.

2. **Input Data**
   - Isi form dengan pemasukan bulanan, pengeluaran per kategori, tabungan, tujuan finansial.

3. **Analisis AI**
   - Klik **Analyze / Generate Insight** → API route memanggil IBM Granite via Replicate.

4. **Output Insight**
   - Ringkasan kondisi keuangan
   - Saran budgeting & optimasi pengeluaran
   - Prediksi tabungan akhir bulan/tahun
   - Visualisasi grafik: pengeluaran & tabungan

---

## 🔹 Contoh Form Input

| Field                | Keterangan                                     |
|----------------------|------------------------------------------------|
| **Pemasukan Bulanan**| Nominal bulanan yang diterima                  |
| **Pengeluaran**      | Makanan, Transportasi, Hiburan, Lain-lain      |
| **Tabungan/Investasi**| Nominal yang disisihkan tiap bulan            |
| **Tujuan Finansial** | (Opsional) Target finansial yang ingin dicapai |

---
**Finance Advisor - IBMGranite** membantu Anda lebih bijak dan terarah dalam mencapai tujuan finansial!
