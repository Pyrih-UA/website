import Image from 'next/image';
import Link from 'next/link';

const pages = [
  ['Про конкурс', '/about'],
  ['Рецепти', '/recipes'],
  ['Переможці', '/winners'],
  ['Партнери', '/partners'],
  ['Про нас', '/about-us'],
] as const;

export function Header() {
  return (
    <div className="header-band">
      <header className="site-header">
        <Link href="/" className="site-logo">
          <Image
            src="/images/competition/logo.svg"
            alt="Мій пиріг незалежності"
            width={192}
            height={62}
            unoptimized
          />
        </Link>
        <nav aria-label="Головна навігація">
          <ul>
            {pages.map(([label, href]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </nav>
      </header>
    </div>
  );
}
