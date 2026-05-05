const express = require("express");
const studentRoutes = require("./src/routes/studentRoutes");

const app = express();
app.use(express.json());

app.use("/students", studentRoutes);


app.get("/", (req, res) => {
    res.send("server is running");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

