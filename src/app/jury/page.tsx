import type { Metadata } from 'next';
import { JuryPlaceholder } from '@/components/home/JuryPlaceholder';

export const metadata: Metadata = { title: 'Журі | Мій пиріг незалежності' };

export default function JuryPage() {
  return (
    <>
      <h1>Журі</h1>
      <JuryPlaceholder />
    </>
  );
}
