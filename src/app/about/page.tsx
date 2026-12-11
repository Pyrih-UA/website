import type { Metadata } from 'next';
import { JuryPlaceholder } from '@/components/home/JuryPlaceholder';
import { competitionIntro, competitionTradition, nominations } from '@/content/competition';

export const metadata: Metadata = {
  title: 'Про конкурс | Мій пиріг незалежності',
  description: 'Журі, номінації та призи Всеукраїнського конкурсу «Мій пиріг незалежності».',
};

export default function AboutCompetition() {
  return (
    <>
      <h1>Про конкурс</h1>
      <nav className="section-nav" aria-label="Розділи про конкурс">
        <a href="#jury">Журі</a>
        <a href="#nominations">Номінації</a>
        <a href="#prizes">Призи</a>
      </nav>
      <p>{competitionIntro}</p>
      <p>{competitionTradition}</p>

      <section className="page-section" id="jury" aria-labelledby="jury-title">
        <h2 id="jury-title">Журі</h2>
        <JuryPlaceholder />
      </section>
      <section className="page-section" id="nominations" aria-labelledby="nominations-title">
        <h2 id="nominations-title">Номінації</h2>
        <ul className="nomination-list">
          {nominations.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </section>
      <section className="page-section" id="prizes" aria-labelledby="prizes-title">
        <h2 id="prizes-title">Призи</h2>
        <p>Оголосимо призи згодом.</p>
      </section>
    </>
  );
}
