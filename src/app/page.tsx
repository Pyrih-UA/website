import Image from 'next/image';
import { JuryPlaceholder } from '@/components/home/JuryPlaceholder';
import Link from 'next/link';
import { Countdown } from '@/components/home/Countdown';

import { competitionIntro, competitionTradition, nominations } from '@/content/competition';

const sampleWinners = [
  { nomination: 'Мій пиріг', pie: 'Вишневий пиріг' },
  { nomination: 'Пиріг від молоді', pie: 'Яблучний пиріг' },
  { nomination: 'Пиріг від спільноти', pie: 'Пиріг із гарбузом' },
];

export default function Home() {
  return (
    <div className="competition-home">
      <section className="field-hero" aria-labelledby="competition-title">
        <div className="field-sky-light" aria-hidden="true" />
        <div className="feature-width">
          <p className="field-label">Українська гастрономічна ініціатива</p>
          <h1 id="competition-title">
            Національний конкурс рецептів пирогів<br />
            <span className="hero-title-name">«Мій пиріг Незалежності»</span>
          </h1>
          <a className="button" href="https://forms.gle/mpTXEqdNj69JuRMW9">
            Поділитися Рецептом
            <span className="application-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section id="competition" className="competition-intro" aria-labelledby="about-title">
        <Image className="pie-mark" src="/images/competition/pie-mark.webp" alt="" width={80} height={80} />
        <div className="feature-width intro-columns">
          <div className="intro-copy">
            <h2 id="about-title">Про конкурс</h2>
            <p>{competitionIntro}</p>
          </div>
          <p className="intro-tradition">{competitionTradition}</p>
          <Image
            className="pie-photo"
            src="/images/competition/pie.webp"
            alt="Пиріг із защипаними краями на столі поруч із качалкою"
            width={891}
            height={594}
            sizes="(max-width: 650px) calc(100vw - 2 * clamp(1.25rem, 5vw, 3rem)), (max-width: 820px) 51vw, 414px"
          />
        </div>
      </section>

      <section id="nominations" className="nomination-band" aria-labelledby="nominations-title">
        <div className="feature-width">
          <h2 id="nominations-title">Номінації</h2>
          <ul className="nomination-list">
            {nominations.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </div>
      </section>

      <section id="jury" className="jury-band" aria-labelledby="jury-title">
        <div className="feature-width">
          <h2 id="jury-title">Журі</h2>
          <JuryPlaceholder />
        </div>
      </section>

      <section id="winners" className="winners-band" aria-labelledby="winners-title">
        <div className="feature-width">
          <h2 id="winners-title">Переможці</h2>
          <p>Демонстраційні картки.</p>
          <ul className="winners-preview">
            {sampleWinners.map(({ nomination, pie }) => (
              <li key={nomination}>
                <p>{nomination}</p>
                <h3>{pie}</h3>
              </li>
            ))}
          </ul>
          <Link className="home-section-link" href="/winners">Переможці і фіналісти</Link>
        </div>
      </section>

      <section id="contact" className="feature-width competition-details" aria-labelledby="details-title">
        <div>
          <h2 id="details-title">Участь у конкурсі</h2>
          <p>Офіційну дату конкурсу та контакти організаторів буде оголошено пізніше.</p>
          <p><a className="home-section-link" href="https://forms.gle/mpTXEqdNj69JuRMW9">Поділитися Рецептом</a></p>
        </div>
        <Countdown />
      </section>
    </div>
  );
}
