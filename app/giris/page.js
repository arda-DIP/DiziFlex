'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
export default function Login() {
  const router = useRouter();
  const [signup, setSignup] = useState(false);
  const [msg, setMsg] = useState('');
  async function submit(e) {
    e.preventDefault();
    if (!supabase) return setMsg('Giriş için Supabase bağlantısını kurun (README).');
    const creds = Object.fromEntries(new FormData(e.target));
    const { data, error } = signup ? await supabase.auth.signUp(creds) : await supabase.auth.signInWithPassword(creds);
    if (error) return setMsg(error.message);
    if (!data.session) return setMsg('Onay bağlantısı için e-postanızı kontrol edin.');
    router.push('/');
  }
  const action = signup ? 'Kayıt ol' : 'Giriş yap';
  return (
    <form onSubmit={submit} className="mx-auto mt-8 max-w-sm space-y-3">
      <h1 className="text-3xl font-extrabold">{action}</h1>
      <input className="input" name="email" type="email" placeholder="E-posta" required />
      <input className="input" name="password" type="password" placeholder="Şifre (en az 6 karakter)" minLength={6} required />
      <button className="btn">{action}</button>
      <p role="status" className="text-isik">{msg}</p>
      <button type="button" onClick={() => setSignup(!signup)} className="text-soluk underline">{signup ? 'Hesabım var' : 'Yeni hesap oluştur'}</button>
    </form>
  );
}
