import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/convert", async (req, res) => {
    const { from, to, amount } = req.query;

    if (!from || !to || !amount) return res.status(400).json({ error: "Parámetros incompletos" });

    try {
        const response = await fetch(`https://api.fxratesapi.com/latest?base=${from}&symbols=${to}`);
        if (!response.ok) throw new Error(`Error API FXRates: ${response.status}`);

        const data = await response.json();
        const rate = data.rates[to];
        if (!rate) throw new Error("No se pudo obtener la tasa");

        const resultado = rate * parseFloat(amount);
        res.json({ result: resultado });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3001, () => console.log("Servidor corriendo en http://localhost:3001"));
