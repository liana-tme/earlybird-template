/*
 * Background content: the picture behind the top of every page.
 * Layout lives in Background.tsx and tokens.css.
 */
export type BackgroundContent = {
  /** A soft, light picture; it is cropped to fill the width of the window and 700px of height. */
  image: { src: string; alt: string };
};

export const backgroundContent: BackgroundContent = {
  image: {
    src: "/images/background/clouds.png",
    alt: "Soft white clouds on a light background",
  },
};
