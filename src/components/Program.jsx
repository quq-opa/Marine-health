"use client";
import { useLocale } from '../context/LanguageContext';

export default function Program() {
  const { t } = useLocale();
  return (
    <section id="program" className="wrap" style={{paddingTop:26}}>
      <h2 style={{textAlign:'center',fontSize:28}}>{t('program_title')}</h2>
      <div className="grid3">
        <div className="card">
          <img src="/images/day1.jpg" alt="day1" style={{width:'100%',borderRadius:8,marginBottom:12}}/>
          <h3>{t('program_day1_title')}</h3>
          <p style={{color:'#6b7280'}}>{t('program_day1_sub')}</p>
        </div>
        <div className="card">
          <img src="/images/day2.jpg" alt="day2" style={{width:'100%',borderRadius:8,marginBottom:12}}/>
          <h3>{t('program_day2_title')}</h3>
          <p style={{color:'#6b7280'}}>{t('program_day2_sub')}</p>
        </div>
        <div className="card">
          <img src="/images/day3.jpg" alt="day3.png" style={{width:'100%',borderRadius:8,marginBottom:12}}/>
          <h3>{t('program_day3_title')}</h3>
          <p style={{color:'#6b7280'}}>{t('program_day3_sub')}</p>
        </div>
      </div>
    </section>
  );
}
