import type { Metadata } from 'next';

const categories = [
  { id: 'regions', name: 'Регіони' },
  { id: 'meat', name: 'М’ясні' },
  { id: 'fruit', name: 'Фруктові' },
  { id: 'quick', name: 'За 30 хв.' },
];

export const metadata: Metadata = {
  title: 'Рецепти | Мій пиріг незалежності',
  description: 'Категорії рецептів пирогів конкурсу: регіональні, м’ясні, фруктові та швидкі — за 30 хвилин.',
};

export default function Recipes() {
  return (
    <div className="recipe-catalog">
      <h1>Рецепти пирогів</h1>
      <nav className="section-nav" aria-label="Категорії рецептів">
        {categories.map(({ id, name }) => <a key={id} href={`#${id}`}>{name}</a>)}
      </nav>
      <p className="recipe-empty">Рецепти ще готуються до публікації. Виберіть категорію, щоб переглянути її.</p>
      {categories.map(({ id, name }) => (
        <section key={id} id={id} className="recipe-category" aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`}>{name}</h2>
          <p>У цій категорії ще немає опублікованих рецептів.</p>
        </section>
      ))}
    </div>
  );
}
