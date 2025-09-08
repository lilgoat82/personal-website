export interface Project {
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  links: {
    demo?: string;
    repo?: string;
    live?: string;
    dashboard?: string;
  };
}