
export interface NavLink {
  href: string;
  label: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link: string;
}

export interface Experience {
  id: number;
  date: string;
  role: string;
  company: string;
  description: string;
}
