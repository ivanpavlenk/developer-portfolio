export const navigationItems = [
  { id: 'home', label: 'Home', href: '/#home' },
  { id: 'about', label: 'What I Do', href: '/#about' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'projects', label: 'Selected projects', href: '/#projects' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
] as const;

export type NavigationItem = (typeof navigationItems)[number];
export type NavigationId = NavigationItem['id'];
