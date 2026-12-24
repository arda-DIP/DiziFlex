'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';
import Grid from '@/components/Grid';
import { getTitles } from '@/lib/data';
export default function Home() {
  const [items, setItems] = useState(null);
  const [type, setType] = useState('hepsi');
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { getTitles().then(setItems).catch((e) => setError(e.message)); }, []);
  if (error) return <p>İçerikler yüklenemedi: {error}</p>;
  if (!items) return <p>Yükleniyor…</p>;
  const hero = items[0];
  const list = items.filter((i) => (type === 'hepsi' || i.type === type) &&
    i.title.toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr')));
  return (
    <>
      {hero && (
        <section className="mb-8 rounded-2xl border-l-8 border-isik bg-perde p-6 sm:p-12">
          <h1 className="text-4xl font-extrabold sm:text-6xl">{hero.title}</h1>
          <p className="my-4 max-w-xl text-soluk">{hero.description}</p>
          <Link href={`/detay?id=${hero.id}`} className="btn"><Icon icon={faPlay} />İncele</Link>
        </section>
      )}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <div className="flex gap-2">
          {[['hepsi','Tümü'],['film','Filmler'],['dizi','Diziler']].map(([v, label]) => (
            <button key={v} onClick={() => setType(v)} className={`rounded-full px-4 py-2 ${type === v ? 'bg-isik text-gece' : 'bg-perde'}`}>{label}</button>
          ))}
        </div>
        <input className="input sm:max-w-xs" placeholder="Dizi veya film ara" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {list.length ? <Grid items={list} /> : <p className="text-soluk">Sonuç yok. Başka bir ad deneyin.</p>}
    </>
  );
}
