"use strict";
// Question 1 #################################################################
function tips() {
  const tips = [
    "Tip 1",
    "Tip 2",
    "Tip 3",
    "Tip 4",
    "Tip 5",
    "Tip 6",
    "Tip 7",
    "Tip 8",
    "Tip 9",
    "Tip 10",
  ];
  const index = Math.floor(Math.random() * 10);
  console.log(tips[index]);
}
// tips() ;

// #################################################################
function sumGrades(sum, grade) {
  return sum + grade;
}
function failedStudents(el) {
  if (el < 60) {
    console.log(el);
  }
}
function studentsfunction() {
  const grades = [60, 100, 10, 15, 85];
  const filteredStudents = grades.filter((el) => el >= 50, grades);
  console.log("filtered students: ", filteredStudents);
  const averageGrade = grades.reduce(sumGrades) / grades.length;
  console.log("average grade: ", averageGrade);
  const SortedGrades = grades.sort(function (a, b) {
    return b - a;
  });
  console.log("sorted grades: ", SortedGrades);
  const highestGrade = SortedGrades.find((grade) => grade <= 100);
  console.log("highest grade: ", highestGrade);
  grades.forEach(failedStudents);
}

//  studentsfunction();

// Question 3 #################################################################

const student1 = {
  name: "Mahmoud",
  age: 20,
  grades: [60, 100, 10, 15, 85],
  printInfo: function () {
    console.log("Name: " + this.name);
    console.log("Age: " + this.age);
    console.log("Grades: " + this.grades);
  },
};
const student2 = {
  name: "Mohamed",
  age: 21,
  grades: [61, 100, 100, 80, 85],
  printInfo: function () {
    console.log("Name: " + this.name);
    console.log("Age: " + this.age);
    console.log("Grades: " + this.grades);
  },
};
const student3 = {
  name: "ahmed",
  age: 31,
  grades: [51, 20, 40, 15, 85],
  printInfo: function () {
    console.log("Name: " + this.name);
    console.log("Age: " + this.age);
    console.log("Grades: " + this.grades);
  },
};

const studentsArray = [student1, student2, student3];
const firstStudentName = studentsArray.find(function (student) {
  if (
    student.grades.find(function (grade) {
      return grade >= 90 && grade <= 100;
    })
  ) {
    return student;
  }
});

// console.log("first student ", firstStudentName.name);

// (3-b) ##################################################################
studentsArray.filter(function (student) {
  if (
    student.grades.find(function (grade) {
      return grade <= 60;
    })
  ) {
    // console.log("student name: ",student.name);
  }
});

// (3-c) ##################################################################

const student4 = {
  name: "Ali",
  age: 25,
  grades: [70, 80, 90, 100, 60],
  printInfo: function () {
    console.log("Name: " + this.name);
    console.log("Age: " + this.age);
    console.log("Grades: " + this.grades);
  },
};
studentsArray.push(student4);

// studentsArray.forEach(function(student) {
//   student.printInfo();
// })

//( 3-d) ##################################################################
studentsArray.pop();
studentsArray.forEach(function (student) {
  // student.printInfo();
});

//( 3-e) ##################################################################

//  studentsArray.sort((a, b) => {
//     return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1})
// console.log("sorted students ",studentsArray)

//( 3-f) ##################################################################

// studentsArray.splice(1, 0,student4,student1);
// console.log("after splice ",studentsArray);

//( 3-g) ##################################################################
// studentsArray.splice(2, 1);
// console.log("after splice ",studentsArray);

//( 3-h) ##################################################################

const newStudentsArray = studentsArray.map(function (student) {
  student.averageGrade =
    student.grades.reduce(sumGrades) / student.grades.length;
  return student;
});
// console.log("new array ",newStudentsArray);

//( 4-1) ##################################################################

const students = [
  {
    name: "Ahmed",
    grades: [85, 90, 78],
    attendance: [true, true, true, false, true],
  },
  {
    name: "Sara",
    grades: [60, 55, 70],
    attendance: [true, false, false, true, false],
  },
  {
    name: "Omar",
    grades: [95, 92, 88],
    attendance: [true, true, true, true, true],
  },
  {
    name: "Lina",
    grades: [45, 50, 58],
    attendance: [true, false, true, false, true],
  },
];

students.map(function (student) {
  student.averageGrade =
    student.grades.reduce(sumGrades) / student.grades.length;
  return student;
});
function calculateAttendancePercentage(attendance) {
  const totalDays = attendance.length;
  const trueDays = attendance.filter((day) => {
    return day == true;
  }).length;
  return (trueDays / totalDays) * 100;
}

//( 4-2) ##################################################################
students.forEach((student) => {
  student.attendanceRate = calculateAttendancePercentage(student.attendance);
});

// console.log(students);

//( 4-3) ##################################################################

// let filteredStudents=students.filter((student) => {
//     if(student.attendanceRate<75){
//         return student;
//     }
//   })
// console.log("students attendance < 75: ",filteredStudents);

//( 4-4) ##################################################################
let filteredStudents = students.filter((student) => {
  if (student.attendanceRate > 75) {
    return student;
  }
});
// console.log(students)
// ??????????????????????????????

//( 4-5) ##################################################################
const honorBadege = students.filter((student) => {
  if (student.attendanceRate >= 90 && student.averageGrade >= 85) {
    return student;
  }
});
//  console.log("honor badge students: ",honorBadege);
//( 5) ##################################################################
const courses = [
  {
    courseName: "JavaScript",
    instructor: "Mr. Smith",
    students: [
      { name: "Ahmed", grades: [80, 90, 85] },
      { name: "Sara", grades: [60, 65, 70] },
      { name: "Omar", grades: [95, 92, 88] },
    ],
  },
  {
    courseName: "Databases",
    instructor: "Ms. Johnson",
    students: [
      { name: "Lina", grades: [55, 58, 60] },
      { name: "Yousef", grades: [72, 75, 78] },
      { name: "Mona", grades: [88, 90, 92] },
    ],
  },
];
//(5-1 & 5-2) ##################################################################
courses.forEach((course) => {
  course.students.forEach((student) => {
    let average = student.grades.reduce(sumGrades) / student.grades.length;
    student.averageGrade = average;
    //  console.log("Student: " + student.name + ", Average Grade: " + average);
  });
});

courses.forEach((course) => {
  course.students.forEach((student) => {
    // console.log(student);
  });
});

//(5-3) ##################################################################

courses.forEach((course) => {
  let totalAverage = course.students.reduce((sum, student) => {
    return sum + student.averageGrade;
  }, 0);

  let courseAverage = totalAverage / course.students.length;

  course.courseAverage = courseAverage;
});
courses.forEach((course) => {
  // console.log(course.courseAverage);
});

//(5-4) ##################################################################

const newCourses = courses.map((course) => {
  if (course.courseAverage >= 70) {
    return course;
  }
});
// console.log("new courses ",newCourses);

//(5-5) ##################################################################

//  ?????????????

//(5-6) ##################################################################
const studentsNames = ["ahmed", "Sara", "Omar", "Lina"];
const sortedNames = studentsNames.sort((a, b) => {
  return a.toLowerCase() < b.toLowerCase() ? -1 : 1;
});

console.log(sortedNames);
