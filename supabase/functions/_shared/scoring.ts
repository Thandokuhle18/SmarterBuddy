export type QuizQuestion = { id: string; correct_option: number };
export type QuizAnswer = { question_id: string; selected_option: number };

export function scoreQuiz(questions: QuizQuestion[], answers: QuizAnswer[]) {
  const selected = new Map(answers.map((answer) => [answer.question_id, answer.selected_option]));
  const correctCount = questions.reduce(
    (count, question) => count + Number(selected.get(question.id) === question.correct_option),
    0,
  );
  return { correctCount, score: Math.round((correctCount / 10) * 100) };
}
