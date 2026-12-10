export type PaperTheme = 'alabastro' | 'nocturno' | 'botanico' | 'atardecer';
export type SealColor = 'carmesi' | 'lapis' | 'bosque' | 'bronce';
export type SealEmblem = 'estrella' | 'rosa' | 'luna' | 'corazon' | 'olivo';
export type MelodyType = 'cumpleanos' | 'vals' | 'brisa' | 'ninguna';

export interface MemoryItem {
  id: string;
  title: string;
  dateLocation: string;
  caption: string;
  imageSrc: string;
}

export interface VoucherItem {
  id: string;
  title: string;
  detail: string;
  redeemed?: boolean;
  redeemedAt?: string;
}

export interface SecretNote {
  id: string;
  label: string;
  message: string;
}

export interface BirthdayLetter {
  id: string;
  recipientName: string;
  recipientSubtitle: string;
  senderName: string;
  dateLabel: string;
  editionLabel: string;
  headline: string;
  openingParagraph: string;
  bodyParagraphs: string[];
  pullQuote: string;
  closingLine: string;
  postscript: string;
  paperTheme: PaperTheme;
  sealColor: SealColor;
  sealEmblem: SealEmblem;
  melody: MelodyType;
  memories: MemoryItem[];
  vouchers: VoucherItem[];
  secretNotes: SecretNote[];
  wishSaved?: string;
  candleBlown?: boolean;
  reactionSent?: boolean;
  replyDraft?: string;
  updatedAt: number;
}

export type AppView = 'carta' | 'recuerdos' | 'escribir' | 'archivo';
