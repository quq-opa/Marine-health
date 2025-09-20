"use client";
import { createContext, useContext, useState } from 'react';
import ru from '../locales/ru.json';
import kz from '../locales/kz.json';

const LocaleContext = createContext();

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState('ru');
  const messages = locale === 'ru' ? ru : kz;
  const t = (key) => messages[key] || key;

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
