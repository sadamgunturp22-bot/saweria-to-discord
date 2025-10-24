import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// GANTI dengan webhook Discord kamu
const DISCORD_WEBHOOK = "ISI_WEBHOOK_DISCORD_DI_SINI";

// Endpoint yang akan dipanggil oleh Saweria
app.post("/saweria", async (req, res) => {
  try {
    const data = req.body;
    const donation = data.donation || {};

    const name = donation.name || "Anonim";
    const amount = donation.amount || 0;
    const message = donation.message || "(tanpa pesan)";
    const platform = donation.platform || "Saweria";

    const payload = {
      embeds: [
        {
          title: "💸 Donasi Baru Masuk!",
          color: 0x00ff88,
          fields: [
            { name: "Nama", value: name, inline: true },
            { name: "Jumlah", value: `Rp ${amount.toLocaleString("id-ID")}`, inline: true },
            { name: "Pesan", value: message }
          ],
          footer: { text: `Via ${platform}` },
          timestamp: new Date().toISOString()
        }
      ]
    };

    await fetch(DISCORD_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    console.log(`✅ Donasi masuk dari ${name}: Rp${amount}`);
    res.status(200).send("OK");
  } catch (err) {
    console.error("❌ Gagal kirim ke Discord:", err);
    res.status(500).send("Error");
  }
});

app.listen(3000, () => console.log("🚀 Server aktif di port 3000"));
