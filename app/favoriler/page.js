'use client';
import { useEffect, useState } from 'react';
import Grid from '@/components/Grid';
import { supabase } from '@/lib/supabase';
export default function Favorites() {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState('Yükleniyor…');
  useEffect(() => {
    (async () => {
      if (!supabase) return setMsg('Favoriler için Supabase bağlantısını kurun (README).');
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return setMsg('Favorilerinizi görmek için giriş yapın.');
      const { data, error } = await supabase.from('favorites').select('titles(*)');
      if (error) return setMsg(error.message);
      setItems(data.map((f) => f.titles));
      setMsg(data.length ? '' : 'Henüz favoriniz yok. Bir içeriğin sayfasından ekleyin.');
    })();
  }, []);
  return (<><h1 className="mb-4 text-3xl font-extrabold">Favorilerim</h1><p className="text-soluk">{msg}</p><Grid items={items} /></>);
}
