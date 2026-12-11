import type { Metadata } from 'next';
import { PartnerLogos } from '@/components/competition/PartnerLogos';

export const metadata: Metadata = {
  title: 'Партнери | Мій пиріг незалежності',
  description: 'Партнери Всеукраїнського конкурсу «Мій пиріг незалежності».',
};

export default function Partners() {
  return (
    <>
      <h1>Партнери</h1>
      <PartnerLogos />
    </>
  );
}
