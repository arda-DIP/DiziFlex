import { supabase } from './supabase';
const t = (id, title, type, genre, year, rating, description) => ({ id, title, type, genre, year, rating, description });
export const demo = [
  t(1,'Kayıp İstasyon','dizi','Gizem',2025,8.6,'Haritada olmayan bir tren istasyonu, her gece farklı bir yolcu bekliyor.'),
  t(2,'Tuz Gölü','film','Dram',2024,7.9,'Bir kardeş, yıllar sonra döndüğü kasabada ailesinin sırrıyla yüzleşiyor.'),
  t(3,'Yörünge 9','dizi','Bilim Kurgu',2026,8.2,'Dünya ile bağlantısı kopan bir istasyon mürettebatının hikâyesi.'),
  t(4,'Son Vapur','film','Romantik',2023,7.4,'İki yabancı, seferler iptal olunca şehirde sabahı bekliyor.'),
  t(5,'Gölge Hesabı','film','Gerilim',2025,8.0,'Bir muhasebeci, defterlerde var olmayan bir adam buluyor.'),
  t(6,'Mahalle Arası','dizi','Komedi',2024,7.7,'Kapanmak üzere olan bir kahvehaneyi kurtarma planları.'),
];
export async function getTitles() {
  if (!supabase) return demo;
  const { data, error } = await supabase.from('titles').select('*').order('rating', { ascending: false });
  if (error) throw error;
  return data;
}
