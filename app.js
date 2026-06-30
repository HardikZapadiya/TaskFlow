require("dotenv").config();
//external modules
const express = require("express");
const bodyParser = require("body-parser");

//local module
const { hostRouter } = require("./routers/hostRouter");
const { storeRouter } = require("./routers/storeRouter");
const { errorPageController } = require("./controllers/errorPageController");

const { mongoConnect } = require("./utils/databaseUtils");

const app = express();
app.use(bodyParser.urlencoded());

app.use((req, res, next) => {
  console.log("HIT Server!!", req.url, req.method);
  next();
});

//use for importing ejs files
app.set("view engine", "ejs");
app.set("views", "views");

//app -> Router
app.use("/host", hostRouter);
app.use(storeRouter);
app.use(errorPageController);

//server running url + mongoose connection:
const PORT = process.env.PORT || 1000;
mongoConnect((client) => {
  console.log("Connected To MongoDB");
  app.listen(PORT, () => {
    console.log(`Server Running at http://localhost:${PORT}`);
  });
});

//kill all server running on same port
// $proc = Get-NetTCPConnection -LocalPort 1000 -ErrorAction SilentlyContinue

// if ($proc) {
//   $proc | Select-Object -ExpandProperty OwningProcess |
//   ForEach-Object { Stop-Process -Id $_ -Force }
//   Write-Host "Port 1000 cleared"
// } else {
//   Write-Host "No process running on port 1000"
// }
