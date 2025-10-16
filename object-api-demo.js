const express = require("express");
const app = express();

let youtuber1 = {
  channelTitle: "십오야",
  sub: "713만명",
  videoNum: "1000개",
};

let youtuber2 = {
  channelTitle: "침착맨",
  sub: "300만명",
  videoNum: "8000개",
};

app.get("/:nickname", function (req, res) {
  const { nickname } = req.params;

  if (nickname == "@15ya.fullmoon") {
    res.json(youtuber1);
  } else if (nickname == "@ChimChakMan_Official") {
    res.json(youtuber2);
  } else {
    res.json({
      message: "개발진이 모르는 url입니다",
    });
  }
});

//개발자가 예상하지 못한 에러 = 예외가 발생했다. => 그렇기에 이 예외를 처리해줘야해! 예외처리!







// map 이란 키 : 밸류 쌍으로 저장하는 저장 형태
app.listen(3000);
