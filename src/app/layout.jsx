import '../styles.css';
import { LocaleProvider } from '../context/LanguageContext';
import Header from '../components/Header';

export const metadata = {
  title: 'Marine Health',
  description: 'Денсаулық марафоны',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <LocaleProvider>
          <Header />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
