// 이번에 만들어볼 기능은 구구단입니다.
// 코드가 실행되었을때 아래와 같이 나오면 됩니다.
// 1 x 1 = 1, 1 x 2 = 2, 1 x 3 = 3, ..., 1 x 9 = 9
// 2 x 1 = 2, 2 x 2 = 4, 2 x 3 = 6, ..., 2 x 9 = 18
// ...
// 9 x 1 = 9, 9 x 2 = 18, 9 x 3 = 27, ..., 9 x 9 = 81

function gugudan() {
  for (let i = 1; i < 10; i++) {
    for (let j = 1; j <= 9; j++) {
      if (9 > j) {
        process.stdout.write(`${i} x ${j} = ${i * j}, `);
      } else {
        process.stdout.write(`${i} x ${j} = ${i * j}`);
      }
    }
    console.log("");
  }
}

gugudan();
