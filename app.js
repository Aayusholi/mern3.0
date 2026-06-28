const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello guys");
});

app.get("/about", (req, res) => {
    res.json({
        message: "This is a new message"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});