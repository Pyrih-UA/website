import type { Metadata } from 'next';
import { WinnersSection } from '@/components/competition/WinnersSection';

export const metadata: Metadata = {
  title: 'Переможці | Мій пиріг незалежності',
  description: 'Переможці та фіналісти сезону конкурсу «Мій пиріг незалежності».',
};

export default function Winners() {
  return (
    <>
      <WinnersSection page />
      <section className="page-section" aria-labelledby="finalists-title">
        <h2 id="finalists-title">Фіналісти від партнерів</h2>
        <p>Оголосимо фіналістів після відбору.</p>
      </section>
    </>
  );
}
