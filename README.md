# Sahne: Dizi ve Film Platformu
## Çalıştırma (Node 20+)
    npm install
    npm run dev
http://localhost:3000 adresini açın. Supabase olmadan örnek verilerle çalışır.

## Supabase bağlantısı
1. supabase.com üzerinde proje açın.
2. SQL Editor'de `supabase/schema.sql` dosyasını çalıştırın.
3. `.env.example` dosyasını `.env.local` olarak kopyalayıp Project URL ve anon (publishable) anahtarını girin.
4. `npm run dev` komutunu yeniden başlatın.

İçerik eklemek için `titles` tablosunu kullanın. `trailer_url` için YouTube embed adresi girin.

## Android uygulaması
GitHub: kodu yükleyin, Actions > "Android APK" çalışması bitince `sahne-apk` dosyasını indirin.
Supabase için Settings > Secrets and variables > Actions altına iki değişkeni ekleyin.

Bilgisayarda (Android Studio ile): `npm install`, `npx cap add android`, `npm run android`, `npx cap open android`.
