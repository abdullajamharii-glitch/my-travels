interface CategoryBadgeProps {
  category: string;
  size?: 'sm' | 'md';
}

const categoryColors: Record<string, string> = {
  asia: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  europe: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  americas: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
  africa: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  oceania: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300',
  'middle east': 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  guide: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
  photography: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300',
};

export default function CategoryBadge({ category, size = 'sm' }: CategoryBadgeProps) {
  const key = category.toLowerCase();
  const colorClass = categoryColors[key] || 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${
        size === 'sm' ? 'text-xs px-2.5 py-1' : 'text-sm px-3 py-1.5'
      } ${colorClass}`}
    >
      {category}
    </span>
  );
}
