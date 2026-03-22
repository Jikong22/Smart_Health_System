const express = require('express');
const XLSX = require('xlsx');
const path = require("path");
const fs = require('fs');

const app = express();
app.use(express.json());

// 서버 실행 시 학생 명단 불러오기
// const studentWorkbook = XLSX.readFile("엑셀 파일 위치");
// const studentSheet = studentWorkbook.Sheets[studentWorkbook.SheetNames[0]];
// const studentData = XLSX.utils.sheet_to_json(studentSheet);

// const studentMap = new Map();
// studentData.forEach(row => {
//   studentMap.set(String(row.학번), row.이름);
// });

// console.log("학생 데이터 로딩 완료");

// // 엑셀에 데이터 쓰기
// function saveRecord(newRecord) {
//   let records = [];

//   // 기존 파일 있으면 읽기
//   if (fs.existsSync('records.xlsx')) {
//     const workbook = XLSX.readFile('records.xlsx');
//     const sheet = workbook.Sheets[workbook.SheetNames[0]];
//     records = XLSX.utils.sheet_to_json(sheet);
//   }

//   // 새 데이터 추가
//   records.push(newRecord);

//   // 다시 엑셀로 변환
//   const newSheet = XLSX.utils.json_to_sheet(records);
//   const newWorkbook = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(newWorkbook, newSheet, 'Records');

//   // 파일 저장
//   XLSX.writeFile(newWorkbook, 'records.xlsx');
// }

// // POST 요청 -> 엑셀에 데이터 저장
// app.post('/save', (req, res) => {
//   const { studentId, prescription } = req.body;

//   const name = studentMap.get(studentId);

//   if (!name) {
//     return res.json({ error: '학생 없음' });
//   }

//   const record = {
//     학번: studentId,
//     이름: name,
//     처방내용: prescription,
//     날짜: new Date().toLocaleString()
//   };

//   saveRecord(record);

//   res.json({ success: true });
// });

// 정적 파일 서빙
app.use(express.static(path.join(__dirname, "public")));

// 메인 페이지 라우팅
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
})

// 서버 실행
app.listen(3000, () => {
    console.log('http://localhost:3000 실행중');
});