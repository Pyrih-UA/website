import Image from 'next/image';

const partners = [
  {
    name: 'їzhakultura',
    url: 'https://yizhakultura.com/',
    file: 'partner-yizhakultura.webp',
    width: 620,
    height: 107,
  },
  {
    name: 'Київська школа економіки',
    url: 'https://kse.ua/',
    file: 'partner-kse.webp',
    width: 620,
    height: 136,
  },
  // The partner's own domain has expired; the logo stays unlinked.
  {
    name: 'Цар Хліб',
    file: 'partner-tsarhlib.webp',
    width: 361,
    height: 176,
  },
  {
    name: 'Gradus',
    url: 'https://gradus.app/',
    file: 'partner-gradus.webp',
    width: 178,
    height: 52,
  },
  {
    name: 'DIVO VODA',
    url: 'https://www.divovoda.com/',
    file: 'partner-divo.webp',
    width: 443,
    height: 340,
  },
];

export function PartnerLogos() {
  return (
    <ul className="partner-logos" role="list">
      {partners.map(({ name, url, file, width, height }) => (
        <li key={name}>
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} — сайт партнера`}
            >
              <Image
                src={`/images/competition/${file}`}
                alt=""
                width={width}
                height={height}
                sizes="(max-width: 650px) 140px, 185px"
              />
            </a>
          ) : (
            <Image
              src={`/images/competition/${file}`}
              alt={name}
              width={width}
              height={height}
              sizes="(max-width: 650px) 140px, 185px"
            />
          )}
        </li>
      ))}
    </ul>
  );
}
