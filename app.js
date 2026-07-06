const student = {
    studentId: "SV001",
    fullName: "Nguyễn Văn A",
    score: 8.5,
};
const { studentId, fullName, score } = student;

console.log(studentId);
console.log(fullName);
console.log(score);

const updateStudent = { ...student, rank: "Giỏi" };
console.log("Dữ liệu mới: ", updateStudent);

//------------------------


const fs = require('fs').promises;

const processData = async () => {
    try {
        console.log("Đang Đọc ");

        const rawData = await fs.readFile('./data.json', 'utf-8');

        const products = JSON.parse(rawData);
        console.log(" ĐỌC THÀNH CÔNG ! Tổng số sản phẩm: ", products.length);

        const gears = products.filter(item => item.category === 'Gear');
        console.log(" Các sản phẩm Gear: ", gears);

        const productNames = products.map(item=>item.name);
        console.log ("Danh sách tên sản phẩm: ", productNames);

        const totalPrice = products.reduce((total,item)=>total + item.price,0);

        console.log(`Tổng giá trị kho hàng: ${totalPrice}VNĐ`)
    }catch (error)
    {
        console.log( "Thất Bại", error.message);
    }

    //=================
    
};

processData();