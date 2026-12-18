import express from "express";
import { scan } from "./scan.js";

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/scan", async (req, res) => {
    const target: string = req.body.target;
    if (target === undefined) {
        res.status(400).json({ error: "No target was specified" });
        return;
    }
    try {
        const result = await scan(target);
        res.json(result);
        return;
    } catch (error) {
        res.status(500).json({ error: "Scan failed" });
        return;
    }
});

app.listen(3000, () => {
    console.log("Server running on localhost:3000");
});
