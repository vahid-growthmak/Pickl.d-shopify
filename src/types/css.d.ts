import "react";

declare module "react" {
  interface CSSProperties {
    /** Framer emits design tokens and extracted values as custom properties. */
    [key: `--${string}`]: string | number | undefined;
    /** `corner-shape` is shipped by the source site but not yet in csstype. */
    cornerShape?: string;
  }
}
