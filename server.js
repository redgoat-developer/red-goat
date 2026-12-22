
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/status", (req, res) => {
    res.json({
        status: "RED GOAT AI server is running!"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`RED GOAT AI running at http://localhost:${PORT}`);
});
