import type { Metadata } from 'next';
import './globals.css';
import './wizard.css';
import './interactive.css';
export const metadata:Metadata={title:'FORMA — мужской трекер калорий',description:'Контроль питания, активности и формы в одном дружелюбном сервисе.'};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="ru"><body>{children}</body></html>}
