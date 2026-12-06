import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <h1>Сторінку не знайдено</h1>
      <p>Можливо, посилання застаріло або сторінку ще не опубліковано.</p>
      <Link href="/recipes" className="button">До рецептів</Link>
    </>
  );
}
