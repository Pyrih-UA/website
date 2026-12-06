import Link from 'next/link';

export default function RecipeNotFound() {
  return (
    <>
      <h1>Рецепт не знайдено</h1>
      <p>Можливо, посилання застаріло або рецепт ще не опубліковано.</p>
      <Link href="/recipes" className="button">До рецептів</Link>
    </>
  );
}
