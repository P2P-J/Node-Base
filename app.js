const express = require("express");
const app = express();

const port = 3000;

app.get("/", function (req, res) {
  res.send("hello world");
});

app.use(express.json());

app.post("/test", function (req, res) {
  // BODY에 숨겨져서 들어온 데이터를 화면에 뿌려줘볼까?

  console.log(req.body.message);
  res.send(req.body.message);
  res.json(req.body);
});

app.listen(port, function () {
  console.log(`Example app listening on port ${port}`);
});
