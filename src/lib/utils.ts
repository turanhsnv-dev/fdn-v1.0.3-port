import { createCn } from "cn/config";

/**
 * Class-name merge that knows the site's custom type scale. Without this,
 * `text-label` / `text-h1` … are mistaken for colours and dropped whenever a
 * text colour (`text-soft`, `text-fg`) appears in the same call.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h1", "h2", "lede", "body", "label"] }],
    },
  },
});
