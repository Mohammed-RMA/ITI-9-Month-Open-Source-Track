import {greet} from './greeting.js';
import {copyObject} from './copyobject.js';
import {concatenateStrings} from './concatenate.js';
import {printAddress} from './nesteddata.js';
import {arrayExtraction} from './array.js';
// 1 ===============================================
console.log(greet("mohamed",'hi'))
console.log(greet("mohamed"))

// 2 ===============================================

// const obj = {
//     name: "mohamed",
//     age: 20,
//     country: "Egypt",
//     arr: [1,2,3,4]
// }
// const newObj = copyObject(obj);
// newObj.arr[0] = 234;
// console.log(obj);
// console.log(newObj);

// 3 ===============================================

// const str1 = "hello";
// const str2 = "world";
// const str3 = "javaScript";
// console.log(concatenateStrings("/", str1, str2, str3));

// 4 ===============================================

const person = { name: "Alice", address: { street: "123 Main St", city: "Los Angeles", country: "USA" } }
// printAddress(person);

// 5 ===============================================

let arr = ["Orange", 10, 3, 7, "Apple", 60, "Banana", 23, "Mango", 8];
// arrayExtraction(arr);

// 6 ===============================================

let set = new Set(["ahmed", "ali", "ahmed", "mohamed"]);
set.add("sara","mohamed");
// console.log(...set);
// for (let i of set) {
//     console.log(i);
// }

// 7 ===============================================
// (a)======
const students=new Map();
students.set("ahmed",{Grades:[
    {Coursename:"JavaScript", Grade:"Excellent"},
    {Coursename:"Jquery", Grade:"Good"},
    {Coursename:"CSS", Grade:"V.Good"}]});
    
students.set("ali",{Grades:[
    {Coursename:"JavaScript", Grade:"Good"},
    {Coursename:"Jquery", Grade:"V.Good"},
    {Coursename:"CSS", Grade:"Excellent"}]});   

    for (let [key, value] of students) {
        console.log(key);
    for (let grade of value.Grades) {
        console.log(grade.Grade);
    }
}
// (b)======
const select = document.getElementById("students");
const result = document.getElementById("result");
for (let [name,] of students) {
    let option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    select.appendChild(option);
}
select.addEventListener("change", function () {
    let studentName = this.value;
    result.innerHTML = "";
    let student = students.get(studentName);
    let selectedStudent = document.createElement("h2");
    selectedStudent.textContent = studentName;
    result.appendChild(selectedStudent);
    for (let grade of student.Grades) {
        let p = document.createElement("p");
        p.textContent = `${grade.Coursename}: ${grade.Grade}`;
        result.appendChild(p);
    }
});