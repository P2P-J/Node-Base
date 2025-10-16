const express = require("express");

const app = express();

app.listen(3000);

app.get("/products/:n", function (req, res) {
  // : 이 땡떙이 나오면 => 어? 나한테 url로 매개변수를 전달해줄 건가보다. req.params.n으로 받을 수있어
  //products/__ 빈칸에 오는 값을 n이라는 변수에 담아줘!
  res.json({
    num: req.params.n,
  });
});
