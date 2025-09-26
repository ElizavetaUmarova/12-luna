const CARD = '4561-2612-1234-5464';

function checkingCardNumberLunaAlgorithm(numCard) {
  const num = numCard.split('-')
  const result = num.join('');
  let sum = 0;
  const parity = (result.length) % 2;
  for (let i = 0; i < result.length; i += 1) {
    let digit = Number(result[i]);
    if (i % 2 === parity) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    sum += digit;
  }
  return Number(sum % 10) === 0;
}

console.log(checkingCardNumberLunaAlgorithm(CARD));