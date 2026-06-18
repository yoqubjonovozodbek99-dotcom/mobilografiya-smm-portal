type TopicCardProps = {
  title: string;
  description: string;
  bullets: string[];
};

export default function TopicCard({ title, description, bullets }: TopicCardProps) {
  return (
    <article className="topic-card">
      <h4>{title}</h4>
      <p>{description}</p>
      <ul>
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}
