import Link from 'next/link';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faStar, faFilm, faTv } from '@fortawesome/free-solid-svg-icons';
const tones = ['from-rose-700', 'from-teal-700', 'from-indigo-600', 'from-amber-700'];
export function Poster({ item }) {
  return (
    <div className={`relative flex aspect-[2/3] items-end overflow-hidden rounded-xl bg-gradient-to-b ${tones[item.id % 4]} to-perde p-3`}>
      {item.poster_url && <img src={item.poster_url} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      {!item.poster_url && <h2 className="text-2xl font-extrabold leading-tight">{item.title}</h2>}
    </div>
  );
}
export default function Grid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((i) => (
        <Link key={i.id} href={`/detay?id=${i.id}`} className="group">
          <Poster item={i} />
          <p className="mt-2 font-semibold group-hover:text-isik">{i.title}</p>
          <p className="flex gap-3 text-sm text-soluk">
            <span><Icon icon={i.type === 'film' ? faFilm : faTv} /> {i.year}</span>
            <span><Icon icon={faStar} className="text-isik" /> {i.rating}</span>
          </p>
        </Link>
      ))}
    </div>
  );
}
