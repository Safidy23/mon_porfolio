// Logos officiels des technologies (SVG auto-hébergés dans /public/images/tech).
const LOGOS = {
  HTML: 'html',
  CSS: 'css',
  JavaScript: 'javascript',
  React: 'react',
  Angular: 'angular',
  'Tailwind CSS': 'tailwind',
  PHP: 'php',
  Laravel: 'laravel',
  Java: 'java',
  'C++': 'cpp',
  Flutter: 'flutter',
  'Next.js': 'nextjs',
  TypeScript: 'typescript',
  Vite: 'vite',
  Supabase: 'supabase',
  'Android Studio': 'androidstudio',
  MySQL: 'mysql',
  PostgreSQL: 'postgresql',
  SQLite: 'sqlite',
  Git: 'git',
  GitHub: 'github',
  'VS Code': 'vscode',
};

export function hasTechLogo(name) {
  return name in LOGOS;
}

export default function TechIcon({ name, size = 20, className = '' }) {
  const file = LOGOS[name];
  if (!file) return null;
  return (
    <img
      src={`/images/tech/${file}.svg`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      draggable="false"
      className={`shrink-0 object-contain ${file === 'github' || file === 'nextjs' ? 'dark:invert' : ''} ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
