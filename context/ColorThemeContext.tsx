import { createContext, useContext, useMemo } from "react";

import {
  BASE_COLORS,
  DEFAULT_BRAND_COLOR,
  SEMANTIC_COLORS,
} from "@/constants/SemanticColors";

type ColorThemeContextType = {
  baseColors: ReturnType<typeof BASE_COLORS>;
  semanticColors: ReturnType<typeof SEMANTIC_COLORS>;
  brandColors: typeof DEFAULT_BRAND_COLOR;
};

export const ColorThemeContext = createContext<ColorThemeContextType>({
  baseColors: BASE_COLORS(DEFAULT_BRAND_COLOR),
  semanticColors: SEMANTIC_COLORS(BASE_COLORS(DEFAULT_BRAND_COLOR)),
  brandColors: DEFAULT_BRAND_COLOR,
});

export const ColorThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { baseColors, semanticColors, brandColors } = useMemo(() => {
    const brandColors = DEFAULT_BRAND_COLOR;
    const baseColors = BASE_COLORS(brandColors);
    const semanticColors = SEMANTIC_COLORS(baseColors);
    return {
      baseColors,
      semanticColors,
      brandColors,
    };
  }, []);

  return (
    <ColorThemeContext.Provider
      value={{
        baseColors,
        semanticColors,
        brandColors: brandColors as typeof DEFAULT_BRAND_COLOR,
      }}
    >
      {children}
    </ColorThemeContext.Provider>
  );
};

export const useColorTheme = () => {
  return useContext(ColorThemeContext);
};
