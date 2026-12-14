# Gökyüzü ☁️

Türkiye'nin 81 ili için anlık hava durumu, saatlik ve 7 günlük tahmin gösteren bir mobil uygulama.
React Native, Expo ve NativeWind ile yazıldı.

<p align="center">
  <img src="docs/ana-ekran.jpg" width="260" alt="Ana ekran" />
  <img src="docs/detaylar.jpg" width="260" alt="Günlük tahmin ve detaylar" />
  <img src="docs/sehir-sec.jpg" width="260" alt="Şehir seçme ekranı" />
</p>

## Özellikler

- Anlık sıcaklık, hava durumu ve hissedilen sıcaklık
- Önümüzdeki 24 saatin tahmini (yatay kaydırılan şerit)
- 7 günlük tahmin; haftanın en düşük ve en yüksek sıcaklığına göre ölçeklenen sıcaklık çubukları
- Nem, rüzgar, UV endeksi, gün doğumu/batımı ve basınç kutuları
- Havaya ve gündüz/geceye göre değişen degrade arka plan (6 tema × gündüz/gece)
- 81 il arasında Türkçe karakterlerden bağımsız arama ("izmir", "Izmir" ve "İzmir" aynı sonucu verir)
- "Konumumu kullan": cihaz konumundan hava durumu ve en yakın ilin adı
- Aşağı çekerek yenileme, yükleniyor ve hata ekranları

## Kullanılan teknolojiler

| Teknoloji                                                    | Ne için                                    |
| ------------------------------------------------------------ | ------------------------------------------ |
| [Expo](https://expo.dev) (SDK 58) ve React Native            | Uygulama altyapısı                         |
| [Expo Router](https://docs.expo.dev/router/introduction/)    | Ekranlar arası geçiş ve parametre gönderme |
| [NativeWind](https://www.nativewind.dev) 4 ve Tailwind CSS 3 | Stil                                       |
| [Open-Meteo](https://open-meteo.com)                         | Ücretsiz, anahtarsız hava durumu API'si    |
| expo-location                                                | Cihaz konumu ve izin isteği                |
| expo-linear-gradient                                         | Degrade arka plan ve sıcaklık çubukları    |
| react-native-reanimated                                      | Bölümlerin belirme animasyonu              |
| @expo-google-fonts/outfit                                    | Outfit yazı tipi                           |

## Kurulum

```bash
git clone <bu-reponun-adresi>
cd gokyuzu
npm install
npx expo start
```

Telefonda denemek için [Expo Go](https://expo.dev/go) uygulamasını indirip terminalde çıkan QR kodu okutun.
Tarayıcıda denemek için terminalde `w` tuşuna basın.

## Proje yapısı

```
src/
├── app/                    Ekranlar (Expo Router)
│   ├── _layout.tsx         Yazı tipleri, durum çubuğu, ekran yığını
│   ├── index.tsx           Ana ekran
│   └── cities.tsx          Şehir seçme ekranı
├── components/             Ekranlarda kullanılan parçalar
│   ├── glass-card.tsx      Yarı saydam kart
│   ├── weather-background.tsx
│   ├── current-weather.tsx
│   ├── hourly-forecast.tsx
│   ├── daily-forecast.tsx
│   └── weather-details.tsx
├── hooks/
│   └── use-weather.ts      Veri çekme, yükleniyor/hata durumu, yenileme
├── lib/
│   ├── weather.ts          Open-Meteo isteği ve verinin dönüştürülmesi
│   ├── weather-codes.ts    Hava kodu → Türkçe metin, ikon, tema
│   ├── location.ts         Konum izni ve en yakın il
│   └── format.ts           Tarih ve sıcaklık biçimlendirme
└── data/
    └── cities.ts           81 il: plaka kodu ve koordinatlar
```

## Veri kaynağı

Hava durumu verileri [Open-Meteo](https://open-meteo.com)'dan alınır (CC BY 4.0).
İl koordinatları Open-Meteo Geocoding API'sinden alınmıştır.
