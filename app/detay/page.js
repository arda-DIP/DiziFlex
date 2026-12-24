'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faHeart, faStar } from '@fortawesome/free-solid-svg-icons';
import { Poster } from '@/components/Grid';
import { getTitles } from '@/lib/data';
import { supabase } from '@/lib/supabase';
function Detail() {
  const id = useSearchParams().get('id');
  const router = useRouter();
  const [item, setItem] = useState();
  const [fav, setFav] = useState(false);
  const [msg, setMsg] = useState('');
  useEffect(() => {
    getTitles().then((all) => setItem(all.find((i) => String(i.id) === id) ?? null)).catch((e) => setMsg(e.message));
    supabase?.from('favorites').select('title_id').eq('title_id', id).then(({ data }) => setFav(!!data?.length));
  }, [id]);
  async function toggle() {
    if (!supabase) return setMsg('Favoriler için Supabase bağlantısını kurun (README).');
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return router.push('/giris');
    const table = supabase.from('favorites');
    const { error } = fav
      ? await table.delete().match({ user_id: user.id, title_id: id })
      : await table.insert({ user_id: user.id, title_id: id });
    if (error) return setMsg(error.message);
    setFav(!fav);
  }
  if (item === undefined) return <p>{msg || 'Yükleniyor…'}</p>;
  if (!item) return <p>İçerik bulunamadı.</p>;
  return (
    <div className="grid gap-8 md:grid-cols-[280px_1fr]">
      <div className="mx-auto w-56 md:w-full"><Poster item={item} /></div>
      <div>
        <h1 className="text-4xl font-extrabold">{item.title}</h1>
        <p className="my-3 text-soluk">{item.year}, {item.genre}, {item.type === 'film' ? 'Film' : 'Dizi'} <Icon icon={faStar} className="ml-2 text-isik" /> {item.rating}</p>
        <p className="mb-5 max-w-xl">{item.description}</p>
        <button onClick={toggle} className="btn"><Icon icon={faHeart} />{fav ? 'Favorilerden çıkar' : 'Favorilere ekle'}</button>
        <p role="status" className="mt-3 text-isik">{msg}</p>
        {item.trailer_url && <iframe src={item.trailer_url} title="Fragman" allowFullScreen className="mt-4 aspect-video w-full rounded-xl" />}
      </div>
    </div>
  );
}
export default function Page() { return <Suspense><Detail /></Suspense>; }
