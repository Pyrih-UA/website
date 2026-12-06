import Image from 'next/image';

export function OrganizerProfile() {
  return (
    <figure className="organizer-profile">
      <blockquote>Це ініціатива, яка підсилює й підсвічує пиріг як впізнавану українську страву та частину святкової традиції.</blockquote>
      <Image src="/images/competition/larysa.webp" alt="" width={330} height={271} />
      <figcaption><strong>Лариса Латипова</strong><br />Гастродослідниця, експертка</figcaption>
    </figure>
  );
}
