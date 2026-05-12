import { getMessageByDay } from '@/utils/motivation';

export default function Motivation() {
  return <p className="motivation-line">{getMessageByDay()}</p>;
}
