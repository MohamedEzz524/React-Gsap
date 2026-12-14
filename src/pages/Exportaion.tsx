import Home from './Home';
import type { RouteObject } from 'react-router-dom';
import About from './about';
import Contact from './Contact';
import Projects from './projects';

type ExtendedRoute = RouteObject & {
  title: string;
};

const routes: ExtendedRoute[] = [
  {
    path: '/',
    title: 'Home',
    element: <Home />,
  },
  {
    path: '/about',
    title: 'About',
    element: <About />,
  },
  {
    path: '/contact',
    title: 'Contact',
    element: <Contact />,
  },
  {
    path: '/projects',
    title: 'Projects',
    element: <Projects />,
  },
];

export default routes;
