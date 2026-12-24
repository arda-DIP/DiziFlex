'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faClapperboard, faHeart, faUser, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { supabase } from '@/lib/supabase';
export default function Navbar() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <nav className="sticky top-0 z-10 bg-gece/90 backdrop-blur border-b border-perde">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-extrabold text-isik"><Icon icon={faClapperboard} className="mr-2" />Sahne</Link>
        <div className="flex gap-5">
          <Link href="/favoriler" aria-label="Favoriler"><Icon icon={faHeart} /> <span className="hidden sm:inline">Favoriler</span></Link>
          {user
            ? <button onClick={() => supabase.auth.signOut()} aria-label="Çıkış yap"><Icon icon={faRightFromBracket} /> <span className="hidden sm:inline">Çıkış yap</span></button>
            : <Link href="/giris" aria-label="Giriş yap"><Icon icon={faUser} /> <span className="hidden sm:inline">Giriş yap</span></Link>}
        </div>
      </div>
    </nav>
  );
}
