import { ContentSection } from '../data/content';

type SectionPageProps = {
  section: ContentSection;
};

export default function SectionPage({ section }: SectionPageProps) {
  return (
    <section className="page-section">
      <div className="section-header">
        <p className="eyebrow">{section.pageTitle}</p>
        <h2>{section.pageSubtitle}</h2>
      </div>
      <article className="content-block">
        <p>{section.intro}</p>
      </article>
      <div className="topic-grid">
        {section.topics.map((topic) => (
          <article key={topic.title} className="topic-card">
            <h4>{topic.title}</h4>
            <p>{topic.description}</p>
            <ul>
              {topic.bullets.map((bullet, index) => (
                <li key={`${topic.title}-${index}`}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
