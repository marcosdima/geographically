export const shuffle = <T>(array: T[]): T[] => {
  const shuffledArray = [...array];
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }
  return shuffledArray;
};

export const randomNumber = (max: number, min: number = 0): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const randomItem = <T>(array: T[]): T => {
  return array[randomNumber(array.length - 1)];
};
