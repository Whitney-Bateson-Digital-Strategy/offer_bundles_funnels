export type Gift = {
  title: string;
  by: string;
  stage: "Attract" | "Capture" | "Nurture" | "Convert" | "Refer";
  description: string;
  value: number; // regular price in US dollars
  link: string;
  coupon?: string;
};

// Accepted gifts go here after submissions close. The sign-up page shows the
// titles and descriptions; only the claim page shows links and coupon codes.
export const gifts: Gift[] = [];
