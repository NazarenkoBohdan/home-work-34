import '.idea/index.css';
import { createApp } from './components/app';
import Logo from './assets/images/logo.png';

const root = document.getElementById('root');
root.appendChild(createApp(Logo));

