import { useState } from 'react';
import { validateGoal } from '../../lib/rules/goal';
import type { GoalErrors } from '../../lib/rules/goal';

export type GoalTopicOption = { id: string; title: string; latestScore: number };

export function GoalForm({
  topics,
  activeCount,
  offline,
  initialTitle = '',
  careerId,
  onSave,
  onCancel,
}: {
  topics: GoalTopicOption[];
  activeCount: number;
  offline: boolean;
  initialTitle?: string;
  careerId?: string;
  onSave: (goal: {
    title: string;
    topicId: string;
    targetScore: number;
    targetDate: string;
    careerId?: string;
  }) => Promise<void>;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initialTitle);
  const [topicId, setTopicId] = useState('');
  const [targetScore, setTargetScore] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [errors, setErrors] = useState<GoalErrors>({});
  const [saving, setSaving] = useState(false);
  const selected = topics.find((topic) => topic.id === topicId);
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validateGoal({
      title,
      topicId,
      targetScore: Number(targetScore),
      targetDate,
      latestScore: selected?.latestScore ?? 0,
      activeCount,
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSaving(true);
    try {
      await onSave({
        title: title.trim(),
        topicId,
        targetScore: Number(targetScore),
        targetDate,
        careerId,
      });
    } catch {
      setErrors({ save: 'We could not save your goal. Try again.' });
    } finally {
      setSaving(false);
    }
  };
  return (
    <form className="goal-form" onSubmit={submit} noValidate>
      <h3>Create a goal</h3>
      <label>
        Goal title
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Reach 80% in linear equations"
          aria-invalid={Boolean(errors.title)}
        />
      </label>
      {errors.title && <p role="alert">{errors.title}</p>}
      <label>
        Topic
        <select value={topicId} onChange={(event) => setTopicId(event.target.value)}>
          <option value="">Choose a topic</option>
          {topics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.title}
            </option>
          ))}
        </select>
      </label>
      {errors.topic && <p role="alert">{errors.topic}</p>}
      <label>
        Target score
        <select value={targetScore} onChange={(event) => setTargetScore(event.target.value)}>
          <option value="">Choose a target score</option>
          {Array.from({ length: 10 }, (_, index) => (index + 1) * 10).map((score) => (
            <option key={score} value={score}>
              {score}%
            </option>
          ))}
        </select>
      </label>
      {errors.targetScore && <p role="alert">{errors.targetScore}</p>}
      <label>
        Target date
        <input
          type="date"
          value={targetDate}
          onChange={(event) => setTargetDate(event.target.value)}
        />
      </label>
      {errors.targetDate && <p role="alert">{errors.targetDate}</p>}
      {'save' in errors && <p role="alert">{errors.save}</p>}
      {errors.limit && <p role="alert">{errors.limit}</p>}
      <div className="goal-form__actions">
        <button type="button" className="button button--secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" disabled={offline || saving}>
          {saving ? 'Saving…' : 'Save goal'}
        </button>
      </div>
    </form>
  );
}
