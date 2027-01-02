// Telefona özel iki özellik: biyometrik onay ve ekran parlaklığı.
import * as Brightness from "expo-brightness";
import * as LocalAuthentication from "expo-local-authentication";
import { useEffect } from "react";

// Ödemeden önce Face ID / parmak izi sorar. Onaylanırsa true döner.
export async function confirmPayment(message) {
  // Telefonda okuyucu var mı?
  const hasHardware = await LocalAuthentication.hasHardwareAsync();

  // Telefona kayıtlı yüz tanıma veya parmak izi var mı?
  const isEnrolled = await LocalAuthentication.isEnrolledAsync();

  // biyometrik doğrulama kurulu değilse doğrulamayı atla
  if (!hasHardware || !isEnrolled) return false;

  // kimlik doğrulamayı başlat
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: message,
    cancelLabel: "Vazgeç",
  });

  // sonucu döndür: true/false
  return result.success;
}

// Bilet ekranı açıkken parlaklığı sonuna kadar açar (QR kolay okunsun),
// ekrandan çıkınca eski haline döner.
export function useMaxBrightness() {
  useEffect(() => {
    let previous; // ekran parkalığının biz değiştirmeden önceki değer
    let left = false; // ekrandanm erken çıkılırsa parlaklığı hiç açma

    // mevcut parklaklığı aldık
    Brightness.getBrightnessAsync().then((value) => {
      // eski parklaklığı sakla
      previous = value;
      // parklıklık 0 ile 1 arasındanır, 1 = en parlak
      if (!left) Brightness.setBrightnessAsync(1);
    });

    // ekrandan ayrılınca eski parlaklığa geri dön
    return () => {
      left = true;
      if (previous !== undefined) Brightness.setBrightnessAsync(previous);
    };
  }, []);
}
