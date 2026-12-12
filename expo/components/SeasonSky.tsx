import { LinearGradient } from "expo-linear-gradient";

import type { Season } from "@/lib/season";
import { seasonLook, type ThemeColors } from "@/lib/theme";

/** The season's light at the top of a page, fading into the page's own ground. Sits behind the content. */
export function SeasonSky({ season, colors, height = 440 }: { season: Season; colors: ThemeColors; height?: number }) {
  const [top, middle] = seasonLook(season, colors).sky;
  return (
    <LinearGradient
      colors={[top, middle, colors.background]}
      locations={[0, 0.55, 1]}
      style={{ position: "absolute", left: 0, right: 0, top: 0, height, pointerEvents: "none" }}
    />
  );
}
