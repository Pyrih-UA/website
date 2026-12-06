import type { Metadata } from 'next';
import { nominations } from '@/content/competition';

export const metadata: Metadata = { title: 'Номінації | Мій пиріг незалежності' };

export default function NominationsPage() {
  return (
    <>
      <h1>Номінації</h1>
      <ul>{nominations.map((name) => <li key={name}>{name}</li>)}</ul>
    </>
  );
}
