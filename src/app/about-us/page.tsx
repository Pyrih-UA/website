import type { Metadata } from 'next';
import { OrganizerProfile } from '@/components/about/OrganizerProfile';
import { competitionIntro } from '@/content/competition';

export const metadata: Metadata = {
  title: 'Про нас | Мій пиріг незалежності',
  description: 'Хто організовує Всеукраїнський конкурс «Мій пиріг незалежності».',
};

export default function AboutUs() {
  return (
    <>
      <h1>Про нас</h1>
      <p>{competitionIntro}</p>
      <section className="page-section" aria-labelledby="organizers-title">
        <h2 id="organizers-title">Організатори</h2>
        <OrganizerProfile />
      </section>
    </>
  );
}
