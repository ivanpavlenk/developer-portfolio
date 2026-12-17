export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  category?: string;
  focus?: string;
  type?: string;
  company?: string;
  client?: string;
  summary: string;
  overview?: readonly string[];
  features?: readonly string[];
  stack?: readonly string[];
  cover: ProjectImage;
  gallery: readonly ProjectImage[];
  responsibilities?: readonly string[];
  challenges?: readonly { challenge: string; solution: string }[];
  challengesTitle?: string;
  architecture?: string;
  architectureTitle?: string;
  achievements?: readonly string[];
};
