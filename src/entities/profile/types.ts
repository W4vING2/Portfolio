export type Profile = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  summary: string[];
  highlights: { label: string; value: string }[];
};
