import { competitionYear } from '@/content/competition';

type Milestone = {
  year: number;
  title: string;
  description: string;
  metrics?: { label: string; value: number }[];
};

const milestones: Milestone[] = [
  {
    year: 2024,
    title: 'Поява ідеї',
    description: 'Виникла ідея конкурсу «Мій пиріг незалежності».',
  },
  {
    year: competitionYear,
    title: 'Поточний сезон',
    description: 'Статистику сезону опублікуємо після підбиття підсумків.',
  },
];

const formatNumber = new Intl.NumberFormat('uk-UA');

export function CompetitionTimeline() {
  return (
    <section className="competition-timeline" aria-labelledby="timeline-title">
      <div className="content-width">
        <h2 id="timeline-title">Історія конкурсу в цифрах</h2>
        <ol className="timeline-milestones" role="list">
          {milestones.map(({ year, title, description, metrics }) => (
            <li key={year}>
              <time dateTime={String(year)}>{year}</time>
              <h3>{title}</h3>
              <p>{description}</p>
              {metrics?.length ? (
                <dl>
                  {metrics.map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{formatNumber.format(value)}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
