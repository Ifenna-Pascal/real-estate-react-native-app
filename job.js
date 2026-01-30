export function nairaToKobo(amountNaira) {
  const safe = Number(amountNaira.toFixed(2));
  const kobo = Math.round(safe * 100);

  if (!Number.isInteger(kobo) || kobo < 10000) {
    throw new Error(`Invalid Paystack amount: ${kobo}`);
  }

  return kobo;
}

console.log(nairaToKobo(164.60000000000002));
