// shared/models/event.model.ts

export interface EventSummary {
  id: string;
  name: string;
  url: string;
  dates?: {
    start?: {
      localDate?: string;
      localTime?: string;
    };
  };
  images?: {
    url: string;
    fallback: boolean;
    height: number;
    ratio: string;
    width: number;
  }[];
  _embedded?: {
    venues?: Array<{
      name?: string;
      city?: { name?: string };
      state?: { name?: string };
      country?: { name?: string };
    }>;
  };
}

export interface ApiResponse {
  page?: Page;
  size?: string;
  _embedded?: { events?: EventSummary[] };
  links?: any;
}

export interface Page {
  number: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export type EventCardVM = EventSummary & { bookmarked: boolean };
