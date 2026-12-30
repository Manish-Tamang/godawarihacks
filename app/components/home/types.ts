import type { RichTextValue } from "@/sanity/lib/portable-text";

export type SanityImage = {
  asset?: {
    _id: string;
    url: string;
    metadata?: {
      lqip?: string;
      dimensions?: { width: number; height: number };
    };
  };
  alt?: string;
} | null;

export type HomePageData = {
  title?: string;
  tagline?: RichTextValue;
  subtitle?: RichTextValue;
  heroBackground?: SanityImage;
  collegeName?: string;
  collegeLogo?: SanityImage;
  collegeUrl?: string;
  startDate?: string;
  endDate?: string;
  registrationStatus?: string;
  stats?: Array<{ _key: string; number: string; label: string }>;
  commitment?: {
    title?: string;
    description?: RichTextValue;
    partners?: Array<{
      _key: string;
      name: string;
      logo?: { asset?: { _id: string; url: string }; alt?: string } | null;
      url?: string;
    }>;
  };
  prizePool?: {
    title?: string;
    description?: RichTextValue;
    prizes?: Array<{
      _key: string;
      title: string;
      amount?: string;
      description?: string;
      icon?: { asset?: { _id: string; url: string } } | null;
      gradientFrom?: string;
      gradientTo?: string;
    }>;
  };
  collegeVideo?: { url?: string; poster?: string } | null;
  about?: {
    title?: string;
    description?: RichTextValue;
    values?: Array<{
      _key: string;
      title: string;
      description?: RichTextValue;
    }>;
    expectations?: Array<{ _key: string; text: string }>;
  };
  photoGallery?: {
    title?: string;
    description?: string;
    photos?: Array<{
      _key: string;
      alt?: string;
      caption?: string;
      hotspot?: { x: number; y: number; height: number; width: number };
      crop?: { top: number; bottom: number; left: number; right: number };
      asset?: {
        _id: string;
        url: string;
        metadata?: {
          lqip?: string;
          dimensions?: { width: number; height: number };
        };
      };
    }>;
  };
  schedule?: ScheduleEventData[];
  venue?: VenueData;
  team?: TeamMemberData[];
  sponsors?: SponsorData[];
} | null;

export type SponsorData = {
  _id: string;
  name: string;
  logo?: SanityImage;
  url?: string;
  tier?: string;
};

export type ScheduleEventData = {
  _id: string;
  title: string;
  day: string;
  time: string;
  description?: RichTextValue;
  location?: string;
  image?: SanityImage;
};

export type VenueData = {
  _id: string;
  name: string;
  address?: string;
  city?: string;
  dates?: string;
  plusCode?: string;
  landmark?: string;
  mapUrl?: string;
  image?: SanityImage;
} | null;

export type TeamMemberData = {
  _id: string;
  name: string;
  role: string;
  faculty?: string;
  image?: SanityImage;
  linkedin?: string;
  github?: string;
  instagram?: string;
};

export type HeroBackground = {
  src: string;
  width: number;
  height: number;
  alt?: string;
};
