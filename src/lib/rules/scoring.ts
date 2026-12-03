export function calculateScore(correctAnswers: number): number {
  if (!Number.isInteger(correctAnswers) || correctAnswers < 0 || correctAnswers > 10) {
    throw new RangeError('A quiz must have between 0 and 10 correct answers.');
  }
  return (correctAnswers / 10) * 100;
}
