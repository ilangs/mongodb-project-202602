// app.js 수정 MongoDB test
const { MongoClient } = require("mongodb");
const client = new MongoClient("mongodb://127.0.0.1");
const dbName = "vehicle";
const collectionName = "car";

async function run() {
  try {
    await client.connect();  // 클라이언트 연결
    const db = client.db(dbName);
    const car = db.collection(collectionName);
    const cursor = car.find({}, { projection: { _id: 0 } });
    await cursor.forEach(console.log);  // 데이터 출력
    console.log("Connected successfully to server");
  } finally {
    await client.close();  // 연결 종료
  }
}

run().catch(console.dir);