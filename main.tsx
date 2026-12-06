import * as React from 'react';
import {createRoot} from 'react-dom/client';
import {AnimatedNavFramer, anhaarNavItems} from '@/components/ui/navigation-menu';
import './styles/globals.css';
import './styles/navigation.css';
import './config.js';
import './script.js';

// Collection pages live at sub-paths, so section links must point back to the homepage.
const isCollectionPage = document.body.dataset.page === 'collection';
const navItems = isCollectionPage
  ? anhaarNavItems.map((item) => ({...item, href: `/${item.href}`}))
  : anhaarNavItems;

const root = document.getElementById('navigation-root');
if (root) {
  createRoot(root).render(
    <React.StrictMode>
      <AnimatedNavFramer items={navItems} />
    </React.StrictMode>
  );
}
