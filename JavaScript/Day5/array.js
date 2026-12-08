export const arrayExtraction = (arr) => {
  const numbers = [];
  const strings = [];

  arr.forEach((element) => {
    if (typeof element === "string") {
      strings.push(element);
    } else if (typeof element === "number") {
      numbers.push(element);
    }
  });
  console.log("even:");
  for (let i in numbers) {
    if (numbers[i] % 2 === 0) {
      console.log(numbers[i]);
    }
  }
  console.log("the index of the string:");
  strings.forEach((str, index) => {
    if (str.startsWith("A")) {
      console.log("index " + index, "string: " + str);
    }
  });
};
