"use client";
import { useLocale } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLocale();
  return (
    <section className="wrap hero">
      <div className="hero-card">
        <div className="badge">📅 22, 23, 24 сентября | Онлайн</div>
        <h1 style={{fontSize:36,margin:'6px 0 12px'}}>{t('hero_title')}</h1>
        <p style={{color:'#6b7280'}}>{t('hero_sub')}</p>
        <div style={{marginTop:18}}>
          <a className="btn" href="#register">{t('register_button')}</a>
        </div>
        <div className="live" style={{marginTop:18}}>
          <div>
            <strong>{t('live_title')}</strong>
            <div style={{color:'#6b7280',marginTop:6}}>{t('live_sub')}</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontWeight:700}}>{t('live_time')}</div>
          </div>
        </div>
      </div>
      <div className="hero-media">
        <img src="/images/hero1.png" alt="hero"/>
      </div>
    </section>
  );
}
