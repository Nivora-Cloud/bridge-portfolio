export interface TeamMember {
  name: string;
  role: { tr: string; en: string };
  email: string;
  phone: string; // human-readable display
  tel: string; // tel: link target (digits + leading +)
  isFounder?: boolean; // yalnız gerçek kurucular Organization JSON-LD "founder"ına girer
}

export const TEAM: TeamMember[] = [];
