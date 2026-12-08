export const copyObject = (obj) => {
  let newObj = { ...obj, copied: true };
  return structuredClone(newObj);
};
