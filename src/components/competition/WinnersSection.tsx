import { competitionYear } from '@/content/competition';

export function WinnersSection({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2';

  return (
    <section className="season-winners" aria-labelledby="season-winners-title">
      <Heading id="season-winners-title">Переможці {competitionYear} року</Heading>
      <figure className="winner-media">
        <div className="winner-media-space" aria-hidden="true" />
        <figcaption>Фото або інфографіку опублікуємо разом із результатами.</figcaption>
      </figure>
    </section>
  );
}
