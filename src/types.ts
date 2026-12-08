export type Site = {
  NAME: string;
  EMAIL: string;
};

export type Metadata = {
  TITLE: string;
  DESCRIPTION: string;
};

export type Socials = {
  NAME: string;
  HREF: string;
}[];

export type Bio = {
  GREETING: string;
  EMOJI: string;
  PARAGRAPHS: string[];
};

export type Project = {
  NAME: string;
  DESCRIPTION: string;
  HREF: string;
};

export type Talk = {
  NAME: string;
  DESCRIPTION: string;
  HREF: string;
  EVENT: string;
  YEAR: string;
};

export type NavLink = {
  NAME: string;
  HREF: string;
};
