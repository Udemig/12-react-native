// expo-image ve LinearGradient'i NativeWind'e tanıtıyoruz:
// className artık bu bileşenlerde de style gibi çalışır.

import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { cssInterop } from "nativewind";

cssInterop(Image, { className: "style" });
cssInterop(LinearGradient, { className: "style" });

export { LinearGradient as Gradient, Image as Img };
