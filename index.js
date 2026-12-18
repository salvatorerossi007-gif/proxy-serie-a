import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

// ⭐ ABILITA CORS PER TUTTE LE ROTTE
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

// ⭐ SERIE A
app.get("/matches", async (req, res) => {
  try {
    const controller = new AbortController();

const timer = setTimeout(() => controller.abort(), 15000);

let response;

try {
  response = await fetch("https://api.football-data.org/v4/competitions/SA/matches", {
    headers: { "X-Auth-Token": process.env.API_KEY },
    signal: controller.signal
  });
} finally {
  clearTimeout(timer);
}


    console.log("STATUS:", response.status);
console.log("REMAINING:", response.headers.get("X-Requests-Available-Minute"));
    if (!response.ok) {
  console.error("ERRORE API SERIE A:", response.status);
  return res.status(502).json({
    error: "Errore API Football-Data",
    status: response.status
  });
}

const data = await response.json();
res.json(data);

 } catch (error) {
  console.error("ERRORE SERIE A:", error);
  res.status(500).json({ error: "Errore nel proxy" });
}
});

// ⭐ MONDIALI
app.get("/wc-matches", async (req, res) => {
  try {
    const response = await fetch("https://api.football-data.org/v4/competitions/WC/matches", {
      headers: { "X-Auth-Token": process.env.API_KEY }
    });

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error("Errore nella chiamata ai Mondiali:", error);
    res.status(500).json({ error: "Errore nel proxy Mondiali" });
  }
});

// ⭐ PING PER TENERE SVEGLIO RENDER
app.get("/ping", (req, res) => {
  res.send("ok");
});

app.listen(PORT, () => console.log(`Proxy attivo su porta ${PORT}`));

