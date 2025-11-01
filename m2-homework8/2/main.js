function sredneeChetnih(chisla) {
  if (chisla.length === 0) {
    return "Не передали числа";
  }

  let chetnye = chisla.filter(num => num % 2 === 0);

  if (chetnye.length === 0) {
    return "В массиве нет чётных чисел";
  }

  let sum = 0;
  for (let i = 0; i < chetnye.length; i++) {
    sum += chetnye[i];
  }

  let srednee = sum / chetnye.length;
  return srednee;
}

// пример:
let massiv = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
console.log(sredneeChetnih(massiv)); // 8
