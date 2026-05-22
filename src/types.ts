export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  colSpan: string; // Tailwind grid span
}

export interface JournalEntry {
  id: string;
  title: string;
  readTime: string;
  date: string;
  image: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  image: string;
}

export interface StatItem {
  value: string;
  label: string;
}
