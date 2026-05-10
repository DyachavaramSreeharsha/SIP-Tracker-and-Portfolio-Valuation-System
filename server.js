const express = require("express");
const client = require("./db");

const investorRoutes = require("./routes/investorRoutes");
const fundRoutes = require("./routes/fundRoutes");
const sipRoutes = require("./routes/sipRoutes");

const app = express();

app.use(express.json());

app.use("/api/investors", investorRoutes);

app.use("/api/funds", fundRoutes);

app.use("/api/sips", sipRoutes);

app.get("/", (request, response) => {
    response.send("SIP Tracker Backend Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});