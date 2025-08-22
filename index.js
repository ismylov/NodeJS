const express = require("express");
const app = express();
const port = 3000;


app.use(express.json());


app.get("/hello", (req, res) => {
  res.send("Salam, ExpressJS işləyir! 🚀");
});


app.post("/data", (req, res) => {
  const data = req.body;
  res.json({
    message: "POST sorğusu qəbul olundu ✅",
    receivedData: data
  });
});


app.listen(port, () => {
  console.log(`✅ Server http://localhost:${port} ünvanında işləyir`);
});

