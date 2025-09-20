"use client";
import { useLocale } from '../context/LanguageContext';

export default function Header() {
  const { locale, setLocale, t } = useLocale();
  return (
    <header className="header">
      <div className="wrap header-inner">
        <div className="logo">{t('site_name')}</div>
        <div style={{display:'flex',alignItems:'center',gap:16}}>
          <nav style={{display:'flex',gap:12}}>
            <a href="#program" style={{color:'#374151',textDecoration:'none'}}>{t('program_title')}</a>
            <a href="#experts" style={{color:'#374151',textDecoration:'none'}}>{t('experts_title')}</a>
            <a href="#register" style={{color:'#374151',textDecoration:'none'}}>{t('form_title')}</a>
          </nav>
          <div className="lang-toggle" role="tablist" aria-label="language selector">
            <button className={locale==='ru'?'active':''} onClick={() => setLocale('ru')}>Рус</button>
            <button className={locale==='kz'?'active':''} onClick={() => setLocale('kz')}>Қаз</button>
          </div>
        </div>
      </div>
    </header>
  );
}
