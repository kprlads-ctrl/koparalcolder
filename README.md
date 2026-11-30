This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## V4 iletişim formu ve bayi verisi

Canlı form için dağıtım ortamında bu üç sunucu değişkenini tanımlayın ve siteyi yeniden derleyip dağıtın.

- `CONTACT_WEBHOOK_URL` e-posta teslimatını yapan HTTPS uç noktası.
- `CONTACT_WEBHOOK_TOKEN` sağlayıcının beklediği gizli Bearer anahtarı. Tarayıcıya aktarılmaz.
- `CONTACT_PRIVACY_URL` COLDER tarafından onaylanmış HTTPS KVKK aydınlatma bağlantısı.

Site, uç noktaya JSON olarak `name`, `company`, `phone`, `email`, `topic` ve `message` gönderir. Uç nokta alıcıyı kendi tarafında ayarlamalı ve talebi kabul ettiğinde 2xx döndürmelidir. Sağlayıcı hatasında veya yapılandırma eksikse kullanıcıya gönderim hatası gösterilir.

Bayi kayıtları COLDER’ın resmî Türkiye ve uluslararası dizininden alınmıştır. Toplu Türkiye listesindeki 68 tekrar firma adı ve adresiyle eşleştirilmiştir. Türkiye ve dünya sınır çizimleri Natural Earth kamu malı verisinden türetilmiştir. Türkiye il alt kümesi PiSpace Maps üzerinden alınmıştır. Harita şekilleri adres konumu ifade etmez. Yol tarifi, yayımlanan adresi harita servisine aktarır.
