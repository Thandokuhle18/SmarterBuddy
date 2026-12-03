export type GoalInput = {
  title: string;
  topicId: string;
  targetScore: number;
  targetDate: string;
  latestScore: number;
  activeCount: number;
};

export type GoalErrors = Partial<
  Record<'title' | 'topic' | 'targetScore' | 'targetDate' | 'limit' | 'save', string>
>;

function localDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateGoal(input: GoalInput): GoalErrors {
  const errors: GoalErrors = {};
  if (input.title.trim().length < 1 || input.title.length > 100)
    errors.title = 'Enter a title of 1 to 100 characters.';
  if (!input.topicId) errors.topic = 'Choose a topic.';
  if (
    !Number.isInteger(input.targetScore) ||
    input.targetScore < 10 ||
    input.targetScore > 100 ||
    input.targetScore % 10 !== 0 ||
    input.targetScore <= input.latestScore
  )
    errors.targetScore = `Choose a target above your latest score of ${input.latestScore}%.`;
  if (!input.targetDate || input.targetDate < localDate(new Date()))
    errors.targetDate = 'Choose today’s date or a later date.';
  else {
    const latest = new Date(`${localDate(new Date())}T00:00:00`);
    const target = new Date(`${input.targetDate}T00:00:00`);
    const days = (target.getTime() - latest.getTime()) / 86_400_000;
    if (days > 365) errors.targetDate = 'Choose a date within the next year.';
  }
  if (input.activeCount >= 5)
    errors.limit = 'You can have up to 5 active goals. Cancel or complete one first.';
  return errors;
}
