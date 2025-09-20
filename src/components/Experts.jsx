"use client";
import { useLocale } from '../context/LanguageContext';

export default function Experts(){
  const { t } = useLocale();
  return (
    <section id="experts" className="wrap" style={{paddingTop:28}}>
      <h2 style={{textAlign:'center',fontSize:28}}>{t('experts_title')}</h2>
      <div className="experts-grid">
        <div className="card">
          <img src="/images/raigyl.png" alt="raigyl" style={{width:'100%',borderRadius:8}}/>
          <h3 style={{marginTop:12}}>Молдахметова Райгуль</h3>
          <ul style={{marginTop:8,color:'#374151'}}>
            <li>Врач-нутрициолог, специалист восточной медицины</li>
            <li>Более 30 лет практики</li>
            <li>Помогает восстанавливать здоровье через питание и мягкие методы</li>
          </ul>
        </div>
        <div className="card">
          <img src="/images/Dinara.png" alt="dinara" style={{width:'100%',borderRadius:8}}/>
          <h3 style={{marginTop:12}}>Жусипбаева Динара</h3>
          <ul style={{marginTop:8,color:'#374151'}}>
            <li>Педиатр, физиопульмонолог</li>
            <li>17 лет опыта в общей медицине</li>
            <li>Эксперт по восстановлению иммунитета</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
