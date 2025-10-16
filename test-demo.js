const express = require("express");
const app = express();

app.get("/", function (req, res) {
  res.json({
    say: "Hello world",
  });
});

//API : GET + "http://localhost:1234/test"

app.get("/test", function (req, res) {
  res.json({
    say: "Test",
  });
});

app.get("/test/1", function (req, res) {
  res.json({
    say: "One!",
  });
});

let nodejsBook = {
  title: "Node.js를 공부해보자.",
  price: 20000,
  description: "이 책 좋음 왜? 김송아가 지음",
};

// app.get("/:nickname", function (req, res) {
//   const param = req.params;
//   res.json({
//     channel: param.nickname,
//   });
// });

//https://www.youtube.com/watch?v=K7U1Yph3XoE/293s
//여기서 watch 뒤에 ? 물음표 이 부분을 쿼리라고 부름. 질의. 즉 질문을 한다는 뜻의 쿼리를 가지고 있구요. 우리는 이걸 보고 쿼리 스트링으로 파라미터를 받는다! 라고 표현한다.

// app.get("/watch", function (req, res) {
//   const q = req.query;
//   console.log(q.v);
//   console.log(q.t);
//   res.json({
//     영상주소 : q.v, 영상시간 : q.t

//   });
// });

app.get("/watch", function (req, res) {
  const { v, t } = req.query;
  console.log(v);
  console.log(t);

  res.json({
    video: v,
    timeline: t,
  });
});

app.listen(3000); //서버 셋팅: 포트 넘버(번호)를 3000으로 셋팅하는거야. 그래서 이 코드는 어디에 두든 상관없이 작동해!
