const express = require("express");
const app = express();
app.listen(1234);

const fruits = [
  { id: 1, name: "apple" },
  { id: 2, name: "orange" },
  { id: 3, name: "banana" },
  { id: 4, name: "grape" },
];

//과일 전체 조회
app.get("/fruits", (req, res) => {
  res.json(fruits); //json array 형태로 fruits를 보내줘
});

//과일 개별 조회
app.get("/fruits/:id", (req, res) => {
  let id = req.params.id;
  //   let fruit = fruits[id];
  var findFruit = fruits.find((f) => f.id == id);

  // fruits.find(function (fruit) {
  //fruits.find(f => f.id == id); 이렇게 화살표 함수로도 쓸 수 있어. 즉 find메소드는 fruits배열 안에 있는 객체 중, id 값이 params.id랑 같은 객체를 찾겠다 라는 뜻이야.
  //     return fruit.id == id;
  //   });

  //아래에 있는 forEach문을 한 줄로 바꿀 수 있는데, 그게 바로 find메서드야. find메서드는 콜백함수의 조건에 맞는 첫번째 요소를 반환해줘.
  //   fruits.forEach(function (fruit) {
  //     if (fruit.id == id) {
  //       findFruit = fruit;
  //     }
  //   });

  if (findFruit) {
    res.json(findFruit);
  } else {
    //예외를 터트린다 = http status code 성공 x 실패로 바꿔준다.
    res.status(404).json({
      message: "전달 주신 id에 해당하는 과일이 없습니다.",
    });
  } //이거 할떄 send가 안됨. json으로 보내야함.

  //   res.json(findFruit);
});

//  지금 이렇게해서 postman에서 돌려보면 localhost:1234/fruits/1 이렇게 돌리면,
// id값을 빼왔음에도 불구하고 id가 1인 apple을 불러오지 못하고, 2번째 요소인 orange를 불러오네. 그 이유는 json도 배열이기 때문에 0부터 시작하는 인덱스 번호를 가지고 있기 때문이지. 그래서 id값을 하나 빼줘야 해. 그래서 위에 let fruit = fruits[id - 1]; 이렇게 바꿔주면, id가 1인 apple이 잘 불러와지지.
