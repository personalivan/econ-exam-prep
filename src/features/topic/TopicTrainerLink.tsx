import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';

export function TopicTrainerLink({ topicId }: { topicId: number }) {
  return (
    <Link to={`/trener?tema=${topicId}`} className="btn full">
      <Icon name="target" size={18} /> Тренировать вопросы этой темы
    </Link>
  );
}
