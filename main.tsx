import * as React from 'react';
import {createRoot} from 'react-dom/client';
import {AnimatedNavFramer} from '@/components/ui/navigation-menu';
import './styles/globals.css';
import './styles/navigation.css';
import './config.js';
import './script.js';
const root=document.getElementById('navigation-root');
if(root)createRoot(root).render(<React.StrictMode><AnimatedNavFramer/></React.StrictMode>);
