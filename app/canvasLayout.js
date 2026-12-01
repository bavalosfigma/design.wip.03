/** Scrollable canvas height (temporary fixed value). */
export const CANVAS_HEIGHT = 6000;

/** Default canvas positions; stacked on load so nothing overlaps. */
export const CANVAS_ELEMENT_SIZE = {
  introArticle: { w: 687, h: 265 },
  workshopPhoto: { w: 332, h: 417 },
  graphic02: { w: 465, h: 465 },
  sparkleGraphic: { w: 214, h: 214 },
  sourceMaterial: { w: 456, h: 270 },
  creativeToolsStatement: { w: 654, h: 132 },
  recentArticles: { w: 458, h: 412 },
};

const GAP = 48;
const TOP = 80;

export const CANVAS_INITIAL_LAYOUT = {
  introArticle: { x: 24, y: TOP },
  workshopPhoto: { x: 750, y: TOP },
  graphic02: {
    x: 750,
    y: TOP + CANVAS_ELEMENT_SIZE.workshopPhoto.h + GAP,
  },
  recentArticles: {
    x: 24,
    y: TOP + CANVAS_ELEMENT_SIZE.introArticle.h + GAP,
  },
  sparkleGraphic: {
    x: 24,
    y:
      TOP +
      CANVAS_ELEMENT_SIZE.introArticle.h +
      GAP +
      CANVAS_ELEMENT_SIZE.recentArticles.h +
      GAP,
  },
  sourceMaterial: {
    x: 87,
    y:
      TOP +
      CANVAS_ELEMENT_SIZE.introArticle.h +
      GAP +
      CANVAS_ELEMENT_SIZE.recentArticles.h +
      GAP +
      CANVAS_ELEMENT_SIZE.sparkleGraphic.h +
      GAP,
  },
  creativeToolsStatement: {
    x: 571,
    y:
      TOP +
      CANVAS_ELEMENT_SIZE.introArticle.h +
      GAP +
      CANVAS_ELEMENT_SIZE.recentArticles.h +
      GAP +
      CANVAS_ELEMENT_SIZE.sparkleGraphic.h +
      GAP,
  },
};

export function getCanvasContentMinHeight() {
  return CANVAS_HEIGHT;
}