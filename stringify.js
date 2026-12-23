let student={
    id:101,
    name:"Arun",
    age:20,
    department:"CSE",
    marks:85
};

//convert javascript object string into json string
let jsonData = JSON.stringify(student);
console.log("JSON DATA");
console.log(jsonData);

let studentData = JSON.parse(jsonData);

console.log("Student Details");
console.log("ID: "+studentData.id);
console.log("Name: "+studentData.name);
console.log("Age: "+studentData.age);
console.log("Department: "+studentData.department);
console.log("Marks: "+studentData.marks);
