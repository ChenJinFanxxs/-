export type MediaAsset = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  status: "approved" | "review" | "private";
};

export type TimelineEvent = {
  id: string;
  date: string;
  title: string;
  summary: string;
  reflection: string;
  location?: string;
  media?: string;
  category: "life" | "learning" | "event" | "project";
  featured?: boolean;
  source: string;
  status: "verified" | "pending";
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  background: string;
  challenge: string;
  actions: string[];
  result: string;
  reflection: string;
  skills: string[];
  media?: string;
  featured?: boolean;
  status: "verified" | "pending";
};