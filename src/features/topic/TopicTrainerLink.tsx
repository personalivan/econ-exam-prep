import { Link } from 'react-router-dom';

export function TopicTrainerLink({ topicId }: { topicId: number }) {
  return (
    <Link to={`/trener?tema=${topicId}`} className="btn full">
      🎯 Тренировать вопросы этой темы
    </Link>
  );
}
