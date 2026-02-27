let students = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];

// tìm sinh vien suat xac
function search(students) {
    let arr_search = students.filter((value) => {
        return value.score >= 8.0;
    });
    let arrNewSearch = arr_search.map((value) => {
        return `${value.name}`;
    });
    console.log(arrNewSearch);
}
search(students);
//đánh giá
function arrSomeAndEvery(students) {
    let arr_some = students.some((value) => {
        return value.score < 4.0;
    });
    if (arr_some) {
        console.log("Có sinh viên yếu");
    } else {
        console.log("Không có sinh viên yếu");
        
    }  
}
arrSomeAndEvery(students);

//ghép nối
function update(students) {
   let studentsLabels = [];
   let arrNew = students.map((value) => {
        return `Tên: ${value.name} - Điểm: ${value.score}`
   });
   studentsLabels.push(arrNew);
   console.log(studentsLabels);
}
update(students);
