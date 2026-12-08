export const printAddress = (person) => {
  let {
    name,
    address: { street, city, country },
  } = person;
  console.log(`city: ${city}`);
};
