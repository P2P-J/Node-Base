const express = require("express");
const app = express();
app.listen(3000);

let db = new Map();

let Notebook = {
  productName: "Notebook",
  price: 2000000,
};

let Cup = {
  productName: "Cup",
  price: 10000,
};

let Chair = {
  productName: "Chair",
  price: 500000,
};

db.set(1, Notebook); // 키로 밸류를 찾을 수 있는 한 쌍을 저장
db.set(2, Cup);
db.set(3, Chair);
db.set("1", "bogeun"); //문자열 1과 숫자 1은 값이 다르다.
console.log(db);

console.log(db.get(1));
console.log(db.get(2));
console.log(db.get(3));
console.log(db.get("1"));

app.get("/:id", function (req, res) {
  let { id } = req.params;
  id = parseInt(id);

  res.json(db.get(id));

  //   console.log(db.get(id)); //이렇게만 적으면 저 db.get(id)에서는 id값이 문자열로 받아져 그렇기에 id를 숫자로 변환시켜줘야해

  if (db.get(id) == undefined) {
    res.json({
      message: "없는 상품입니다.",
    });
  } else {
    (product = db.get(id)), (product.id = id);
    res.json(product);
  }

  res.send("hello world");
});
