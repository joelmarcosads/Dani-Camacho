import { Link } from 'react-router-dom';

export interface Crumb {
  name: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Trilha de navegação" className="text-sm text-brand-900/70 mb-8">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((c, i) => (
          <li key={c.name} className="flex items-center gap-2">
            {c.to ? (
              <Link to={c.to} className="underline underline-offset-4 hover:text-brand-800">
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-brand-900">
                {c.name}
              </span>
            )}
            {i < items.length - 1 && <span aria-hidden="true">›</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
