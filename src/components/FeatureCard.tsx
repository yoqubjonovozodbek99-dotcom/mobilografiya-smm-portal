type FeatureCardProps = {
  title: string;
  details: string[];
  label?: string;
};

export default function FeatureCard({ title, details, label }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <div className="feature-card-header">
        <h3>{title}</h3>
        {label ? <span className="feature-label">{label}</span> : null}
      </div>
      <ul>
        {details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </article>
  );
}
