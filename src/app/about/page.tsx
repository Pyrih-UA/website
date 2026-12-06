import type { Metadata } from 'next';
import { OrganizerProfile } from '@/components/about/OrganizerProfile';
import { competitionIntro, competitionTradition } from '@/content/competition';

export const metadata: Metadata = { title: 'Про конкурс | Мій пиріг незалежності' };

export default function About() {
  return (
    <>
      <h1>Про конкурс</h1>
      <p>{competitionIntro}</p>
      <p>{competitionTradition}</p>
      <section>
        <h2>Організатори</h2>
        <OrganizerProfile />
      </section>
    </>
  );
}
