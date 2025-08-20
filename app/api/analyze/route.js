import Replicate from "replicate";

export async function POST(req) {
  const body = await req.json();
  const prompt = `Berikut data keuangan bulanan saya:
  Pemasukan: Rp ${body.pemasukan}
  Pengeluaran: Makanan Rp ${body.makanan}, Transportasi Rp ${body.transportasi}, Hiburan Rp ${body.hiburan}, Lain-lain Rp ${body.lain}
  Total Tabungan: Rp ${body.tabungan}
  Investasi: Rp ${body.investasi}
  Tujuan: ${body.tujuan}

  Tolong analisis kondisi keuangan saya dalam bentuk bahasa indonesia, berikan rekomendasi budgeting, prediksi tabungan akhir bulan, dan saran optimasi pengeluaran. Ringkas jawaban maksimal 200 kata, jangan terlalu panjang dan jangan di tulis kembali inputan saya dari pemasukan sampai tujuan finansial.`;

  const replicate = new Replicate();
  try {
    const output = await replicate.run("ibm-granite/granite-3.3-8b-instruct", {
      input: { prompt },
    });
    return Response.json({
      text: Array.isArray(output) ? output.join("") : output,
    });
  } catch (err) {
    return Response.json({ text: "Gagal memanggil AI." });
  }
}
