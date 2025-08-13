export const formatCurrency = (
  amount: number,
  currency: string = 'KRW',
): string => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const formatNumber = (number: number): string => {
  return new Intl.NumberFormat('ko-KR').format(number);
};
