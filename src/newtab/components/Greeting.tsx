import { getGreetingText } from '@/utils/date';

interface GreetingProps {
  userName: string;
}

export default function Greeting({ userName }: GreetingProps) {
  return (
    <div className="greeting-block">
      <p className="eyebrow">Personal Focus</p>
      <h2 className="greeting-text">{getGreetingText(userName)}.</h2>
    </div>
  );
}
