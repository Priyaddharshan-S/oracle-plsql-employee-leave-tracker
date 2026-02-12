const express = require("express");
const bodyParser = require("body-parser");
const routes = require("./routes/leaveRoutes");

const app = express();

app.use(bodyParser.json());
app.use(express.static("public"));
app.use("/api", routes);

app.listen(3000, () => console.log("Server running on port 3000"));
