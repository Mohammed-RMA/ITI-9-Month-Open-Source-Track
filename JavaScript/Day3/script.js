function getArray() {
  const size = parseInt(prompt("Enter the size of the array:"));
  let arr = [size];
  for (let i = 0; i < size; i++) {
    let element;
    do {
      element = prompt(`Enter a valid number :`);
    } while (isNaN(element));
    arr[i] = parseInt(element);
  }
  return arr;
}
// let arr=getArray();
function arrayOperations(arr) {
  console.log(`choose the operation you want to perform on the array:
a Display the array in the same order it was entered
b Display the array in ascending order
c Display the array in descending order
d Display the reversed version of the original array
e Display only even numbers from the array. If none exist, show an alert
f Ask the user for a number, then display all array elements divisible by it. If none
exist, show an alert
g Display a new array where all numbers have a 30% discount applied
h Display a string of all numbers concatenated using ***
    `);

  do {
    const choice = prompt("Enter your choice (a-h):").toLowerCase();
    switch (choice) {
      case "a":
        console.log(arr);
        break;
      case "b":
        console.log(arr.toSorted((a, b) => a - b));
        break;
      case "c":
        console.log(arr.toSorted((a, b) => b - a));
        break;
      case "d":
        console.log(arr.reverse());
        break;
      case "e":
        const evenNumbers = arr.filter((num) => num % 2 === 0);
        if (evenNumbers.length) {
          console.log(evenNumbers);
        } else {
          alert("No even numbers ");
        }
      case "f":
        const number = parseInt(
          prompt("Enter a number to check elements divisible by it: "),
        );
        const divisibleArray = arr.filter((num) => num % number === 0);
        if (divisibleArray.length) {
          console.log(divisibleArray);
        } else {
          alert(`No elements divisible by ${number}`);
        }
        break;
      case "g":
        const discountArray = arr.map((num) => num - num * 0.3);
        console.log(discountArray);
        break;
      case "h":
        const concatenatedString = arr.join("***");
        console.log(concatenatedString);
        break;
    }
    var continueChoice = prompt("Do you want to continue (y/n)").toLowerCase();
  } while (continueChoice == "y");
}

// arrayOperations(arr);

// ###############################################################
function countVowels(str) {
  const vowels = ["a", "e", "i", "o", "u"];
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
      count++;
    }
  }
  return count;
}
// console.log(countVowels("MOhamed Mahmoud"));

// ###############################################################
function capitalizeWords(str) {
  const splittedString = str.split(" ");
  capalizedString = splittedString
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
  return capalizedString;
}
// console.log(capitalizeWords("mohamed mahmoud "));

// ###############################################################
function countCharOccurrences(str, char) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      count++;
    }
  }
  return count;
}
// console.log(countCharOccurrences("mohamed mahmoud","m"));

// ###############################################################
function countWords(str) {
  const words = str.split(" ");
  return words.length;
}

// console.log(countWords("mohamed mahmoud"));
// ###############################################################

function userInputValidation() {
  let flag = true;
  let name, phoneNumber;
  do {
    name = prompt("Enter your name: ");
    for (let i = 0; i < name.length; i++) {
      if (
        !(
          (name[i] >= "a" && name[i] <= "z") ||
          (name[i] >= "A" && name[i] <= "Z")
        )
      ) {
        break;
      }
      if (i == name.length - 1) {
        flag = false;
        break;
      }
    }
  } while (flag);

  const phoneStarts = ["010", "011", "012", "015"];
  flag = true;

  do {
    phoneNumber = prompt("Enter your number: ");
    if (
      phoneNumber.length == 11 &&
      phoneStarts.includes(phoneNumber.slice(0, 3))
    ) {
      flag = false;
    }
  } while (flag);

  console.log("Name is : " + name);
  console.log("phone is : " + phoneNumber);
}
// userInputValidation();

// ###############################################################
function checkBirthDate(birthDate) {
  if (birthDate.length != 10 || birthDate[2] != "-" || birthDate[5] != "-") {
    alert("wrong format.");
    BirthDate();
  }
}
function BirthDate() {
  let flag = true;
  let birthDate;
  birthDate = prompt("Enter your birth date in the format (dd-mm-yyyy): ");
  checkBirthDate(birthDate);
  let [day, month, year] = birthDate.split("-");
  DateOfBirth = new Date(year, month - 1, day);
  alert(`Your date of birth is: ${DateOfBirth.toDateString()}`);
  return DateOfBirth;
}
// BirthDate();

// ###############################################################
let dateString = new Date(2003, 7, 4).toDateString();
function getDayName(dateString) {
  let dayname = dateString.split(" ")[0];
  console.log(`the name is ${dayname}`);
}
// getDayName(dateString);

// ###############################################################

function internationalPhoneValidation() {
  let phoneNumber;
  const phoneStarts = ["010", "011", "012", "015"];
  flag = true;
  do {
    phoneNumber = prompt("Enter your number: ");

    if (
      phoneNumber.length == 14 &&
      phoneNumber.startsWith("002") &&
      phoneStarts.includes(phoneNumber.slice(3, 6))
    ) {
      flag = false;
    }
  } while (flag);

  console.log("phone is : " + phoneNumber);
}
// internationalPhoneValidation();
// ###############################################################
function calculateAgeDays() {
  let birthDate = BirthDate();
  let currentDate = new Date();
  if (birthDate <= currentDate) {
    let ageInDays = Math.floor(
      (currentDate - birthDate) / (1000 * 60 * 60 * 24),
    );
    console.log(`Your age in days is: ${ageInDays}`);
  } else {
    alert("birth date is invalid");
    calculateAgeDays();
  }
}
// calculateAgeDays();
