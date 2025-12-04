function filterArray(numbers, value) {
  const novoMass = [];
  for (let i = 0; i < numbers.length; i++) {
    const number = numbers[i];
    if (number > value) {
      novoMass.push(number);
    }
  }
  return novoMass;
}
console.log(filterArray([1, 2, 3, 4, 5], 3)); // [4, 5]
console.log(filterArray([1, 2, 3, 4, 5], 4)); // [5]
console.log(filterArray([1, 2, 3, 4, 5], 5)); // []
console.log(filterArray([12, 24, 8, 41, 76], 38)); // [41, 76]
console.log(filterArray([12, 24, 8, 41, 76], 20)); // [24, 41, 76]
