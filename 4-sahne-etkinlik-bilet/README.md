# 1. Kurulum, store, sekmeler

```
npx create-expo-app@latest .
npm run reset-project        (soruya "n")
npx expo install nativewind@4.2.7 expo-linear-gradient expo-haptics expo-local-authentication expo-brightness react-native-svg react-native-qrcode-svg @reduxjs/toolkit react-redux @expo-google-fonts/space-grotesk @expo/vector-icons react-native-reanimated react-native-worklets react-native-gesture-handler
npm install -D tailwindcss@^3.4.17
```

1. `global.css` ve `data.js`'i kopyala.
2. `npx tailwindcss init`
3. Yaz: `babel.config.js`, `metro.config.js`, `tailwind.config.js`.
4. `app.json`: `userInterfaceStyle: "dark"`, splash rengi `#09090B`, `expo-local-authentication` eklentisi.
5. `src/app` içindeki iki `.tsx` dosyasını sil.
6. `store/events-slice.js`: yalnız `list`, `category`, `setCategory`.
7. `store/index.js`: yalnız `events`.
8. `app/_layout.js`: yazı tipleri, `Provider`, `Stack`.
9. `app/(tabs)/_layout.js`: iki sekme, rozet yok.
10. `(tabs)/index.js` ve `(tabs)/tickets.js`: şimdilik tek `Text`.
