import { IconName } from "@/lib/weather-codes";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { Text, View } from "react-native";

interface Props {
  title?: string;
  icon?: IconName;
  className?: string;
  children: ReactNode;
}

const GlassCard = ({ title, icon, className = "", children }: Props) => {
  return (
    <View className={`rounded-3xl border border-white/10 bg-black/15 p-4 ${className}`}>
      {title && (
        <View className="mb-3 flex-row items-center gap-1.5">
          {icon && <MaterialCommunityIcons name={icon} size={14} color="rgba(255,255,255,0.6)" />}
          <Text className="font-outfit-medium text-xs uppercase tracking-widest text-white/80">
            {title}
          </Text>
        </View>
      )}

      {children}
    </View>
  );
};

export default GlassCard;
