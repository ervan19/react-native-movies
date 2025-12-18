import {
  DEFAULT_BRAND_PRIMARY_COLOR,
  DEFAULT_BRAND_SECONDARY_COLOR,
} from "@/constants/colors";
import { capitalize } from "lodash";

export function generatePrimaryScale({
  primary,
  secondary,
  defaultPrimary,
  defaultSecondary,
}: {
  primary?: { h: number; s: number; l: number };
  secondary?: { h: number; s: number; l: number };
  defaultPrimary: typeof DEFAULT_BRAND_PRIMARY_COLOR;
  defaultSecondary: typeof DEFAULT_BRAND_SECONDARY_COLOR;
}): Record<string, string> {
  const colors = {
    ...defaultPrimary,
    ...defaultSecondary,
  };

  const generateScale = (
    base: { h: number; s: number; l: number },
    prefix: string
  ) => {
    const MIN_L = 4;
    const MAX_L = 98;
    const steps = [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

    const shadesBefore = [0, 50, 100, 200, 300, 400];
    const shadesAfter = [600, 700, 800, 900];

    // Steps to lighten toward 98
    const lightenSteps = shadesBefore.length;
    const darkenSteps = shadesAfter.length;

    const lightDiff = MAX_L - base.l;
    const darkDiff = base.l - MIN_L;

    const satLightDiff = 100 - base.s;
    const satDarkDiff = base.s; // scale to 0

    steps.forEach((step) => {
      let l = base.l;
      let s = base.s;

      if (step < 500) {
        const i = shadesBefore.indexOf(step);
        const lightenAmount = (lightDiff / lightenSteps) * (lightenSteps - i);
        const satIncrease = (satLightDiff / lightenSteps) * (lightenSteps - i);
        l = Math.min(MAX_L, Math.round(base.l + lightenAmount));
        s = Math.min(100, Math.round(base.s + satIncrease));
      } else if (step > 500) {
        const i = shadesAfter.indexOf(step);
        const darkenAmount = (darkDiff / darkenSteps) * (i + 1);
        const satDecrease = (satDarkDiff / darkenSteps) * (i + 1);
        l = Math.max(MIN_L, Math.round(base.l - darkenAmount));
        s = Math.max(0, Math.round(base.s - satDecrease));
      }

      const typedPrefix = capitalize(prefix) as "Primary" | "Secondary";
      const typedStep = step as
        | 0
        | 50
        | 100
        | 200
        | 300
        | 400
        | 500
        | 600
        | 700
        | 800
        | 900;

      colors[`brand${typedPrefix}${typedStep}`] = `hsl(${base.h} ${s}% ${l}%)`;

      return colors;
    });
  };

  if (primary) {
    generateScale(primary, "primary");
  }

  if (secondary) {
    generateScale(secondary, "accent");
  }

  return colors;
}

export function extractHsl(color: string) {
  const hsl = color.match(
    /hsl\((\d+(?:\.\d+)?),\s*(\d+(?:\.\d+)?)%,\s*(\d+(?:\.\d+)?)%\)/
  );
  if (!hsl) {
    return undefined;
    // throw new Error('Invalid color', color);
  }
  return {
    h: parseInt(hsl[1]),
    s: parseInt(hsl[2]),
    l: parseInt(hsl[3]),
  };
}

export function hslToHex(h: number, s: number, l: number) {
  s /= 100;
  l /= 100;

  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    Math.round(
      255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))
    );

  const toHex = (x: number) => x.toString(16).padStart(2, "0");

  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

export function parseHslToHex(hslString: string) {
  // Regex to extract hue, saturation, and lightness values
  const regex = /hsl\((\d+)\s*(\d+)%\s*(\d+)%\)/;
  const match = hslString.match(regex);

  if (!match) {
    // Handle cases where the string format doesn't match expected HSL
    console.warn(`Invalid HSL string format: ${hslString}`);
    return "";
  }

  const h = parseInt(match[1], 10);
  const s = parseInt(match[2], 10);
  const l = parseInt(match[3], 10);

  // HSL to RGB conversion logic (normalized 0-1)
  const lightnessNormalized = l / 100;
  const a = (s * Math.min(lightnessNormalized, 1 - lightnessNormalized)) / 100;

  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color =
      lightnessNormalized - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0"); // Convert to 2-digit hex
  };

  return `#${f(0)}${f(8)}${f(4)}`;
}

export function setHslOpacity(hsl: string, opacity: number) {
  const hslObject = extractHsl(hsl);
  if (!hslObject) {
    return hsl;
  }
  return `hsl(${hslObject.h} ${hslObject.s}% ${hslObject.l}% / ${opacity})`;
}
