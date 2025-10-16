//express 모듈 셋팅

const express = require("express");
const app = express();

//서버 셋팅 : 포트 넘버(번호) 3000으로 셋팅
app.listen(4444);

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

let db = new Map(); //map은 key - values 쌍으로 이루어진 자료구조, 즉 json같은 느낌이다.
var id = 1;

db.set(id++, youtuber1);
db.set(id++, youtuber2);

// GET + "/"  및  REST API 설계  -> 파라미터는 문자열로 들어오기 때문에, 숫자열로 바꿔줘야해 id를
app.get("/youtubers", function (req, res) {
  // 전체 유튜버 정보를 보여줘
  var youtubers = {};

  if (db.size !== 0) {
    db.forEach(function (value, key) {
      youtubers[key] = value;
    });

    res.json(youtubers);
  } else {
    res.status(404).json({
      message: "조회할 유튜버 정보가 없습니다.",
    });
  }

  /*
  res.json(JSON.stringify(jsonObject));   JSON.stringify()  : json 형태로 바꿔주는 메서드 인데, 확인해보니 안예뻐서 안써도 될듯
}); */
});
app.get("/youtubers/:id", function (req, res) {
  let { id } = req.params;
  id = parseInt(id);

  const youtuber = db.get(id);

  if (youtuber == undefined) {
    res.json({
      message: "유튜버 정보를 찾을 수 없어",
    });
  } else {
    res.json(youtuber);
  }
});

app.use(express.json()); //http 외 모듈인 '미들웨어':json 설정
app.post("/youtubers/", function (req, res) {
  // BODY에 숨겨져서 들어온 데이터를 화면에 뿌려줘볼까?
  const channelTitle = req.body.channelTitle;
  if (channelTitle) {
    db.set(id++, req.body); //4라는 id값을 가지고 있는 새로운 유튜버를 db에 저장하는 코드(객체를 넣어줘야해)
    res.status(201).json({
      message: `${db.get(id - 1).channelTitle} 님 유튜버 생활을 응원합니다!`,
    });
  } else {
    res.status(400).json({
      message: "요청 값을 제대로 보내주세요!",
    });
  }
  //이제 등록을 해줘야 하는데 Map(db)에 저장(put) 해주셔야 함.
});

app.delete("/youtubers/:id", function (req, res) {
  let { id } = req.params;
  id = parseInt(id);

  var youtuber = db.get(id);
  if (youtuber) {
    const channelTitle = youtuber.channelTitle;
    db.delete(id);

    res.json({
      message: `${channelTitle}님 유튜버 정보가 삭제되었습니다.`,
    });
  } else {
    res.json({
      message: `${id}번 유튜버 정보가 없습니다.`,
    });
  }

  // if (db.get(id) == undefined) {
  //   res.json({
  //     message: `${id}번 유튜버 정보가 없습니다.`,
  //   });
  //   return;
  // } else {
  //   const name = db.get(id).channelTitle;
  //   db.delete(id); //db에서 id에 해당하는 데이터를 삭제
  //   res.json({
  //     message: `${name}님 유튜버 정보가 삭제되었습니다.`,
  //   });
  // }
});

app.delete("/youtubers/", function (req, res) {
  //db에 값이 1개 이상이면 전체삭제 해주고, 1개도 없으면 없다고 알려주기.

  if (db.size >= 1) {
    db.clear(); //db에 있는 모든 데이터를 삭제
    res.json({
      message: "모든 유튜버 정보가 삭제되었습니다.",
    });
  } else {
    res.status(404).json({
      message: "삭제할 유튜버 정보가 없습니다.",
    });
  }
});

app.put("/youtubers/:id", function (req, res) {
  let { id } = req.params;
  id = parseInt(id);

  var youtuber = db.get(id);
  var oldTitle = youtuber.channelTitle;
  if (youtuber == undefined) {
    res.status(404).json({
      message: `${id}번 유튜버는 없는 유튜버입니다.`,
    });
  } else {
    var newTitle = req.body.channelTitle;
    youtuber.channelTitle = newTitle;

    db.set(id, youtuber); //db에 업데이트 된 youtuber 정보를 다시 저장
    res.json({
      message: `채널명이 ${oldTitle}에서 ${youtuber.channelTitle}로 유튜버 정보가 수정되었습니다.`,
    });
  }
});
