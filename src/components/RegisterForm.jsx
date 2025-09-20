"use client";
import { useState } from 'react';
import { useLocale } from '../context/LanguageContext';

export default function RegisterForm(){
  const { t } = useLocale();
  const [form, setForm] = useState({ name:'', phone:'', email:'', note:'' });
  const [status, setStatus] = useState(null);

  async function submit(e){
    e.preventDefault();
    setStatus('loading');
    try{
      const res = await fetch('/.netlify/functions/register', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(form)
      });
      if(res.ok){ setStatus('success'); setForm({ name:'', phone:'', email:'', note:'' }); }
      else setStatus('error');
    }catch(err){ console.error(err); setStatus('error'); }
  }

  return (
    <section id="register" className="wrap" style={{paddingTop:28}}>
      <div className="card" style={{maxWidth:720,margin:'0 auto'}}>
        <h2>{t('form_title')}</h2>
        <form className="form" onSubmit={submit} style={{marginTop:12}}>
          <input required placeholder={t('name_placeholder')} value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
          <input placeholder={t('phone_placeholder')} value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} />
          <input required placeholder={t('email_placeholder')} value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
          <textarea placeholder={t('note_placeholder')} value={form.note} onChange={(e)=>setForm({...form,note:e.target.value})} rows={4} />
          <button className="btn" type="submit">{t('submit')}</button>
          {status==='success' && <p style={{color:'green',marginTop:8}}>{t('success')}</p>}
          {status==='error' && <p style={{color:'red',marginTop:8}}>Ошибка при отправке</p>}
        </form>
      </div>
    </section>
  );
}
