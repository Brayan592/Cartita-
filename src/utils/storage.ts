import { DEFAULT_LETTER } from '../data/presets';
import { BirthdayLetter } from '../types/letter';

const STORAGE_KEY_LETTERS = 'cartas_de_luz_letters_v2';
const STORAGE_KEY_ACTIVE_ID = 'cartas_de_luz_active_id_v2';

export function loadSavedLetters(): BirthdayLetter[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LETTERS);
    if (!raw) {
      const initial = [DEFAULT_LETTER];
      localStorage.setItem(STORAGE_KEY_LETTERS, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as BirthdayLetter[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [DEFAULT_LETTER];
    }
    return parsed;
  } catch {
    return [DEFAULT_LETTER];
  }
}

export function saveAllLetters(letters: BirthdayLetter[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_LETTERS, JSON.stringify(letters));
  } catch {
    // Graceful fallback if localStorage quota is full
  }
}

export function upsertLetter(letter: BirthdayLetter): BirthdayLetter[] {
  const existing = loadSavedLetters();
  const idx = existing.findIndex((item) => item.id === letter.id);
  const updatedLetter: BirthdayLetter = {
    ...letter,
    updatedAt: Date.now(),
  };
  let next: BirthdayLetter[];
  if (idx >= 0) {
    next = existing.map((item, i) => (i === idx ? updatedLetter : item));
  } else {
    next = [updatedLetter, ...existing];
  }
  saveAllLetters(next);
  setActiveLetterId(updatedLetter.id);
  return next;
}

export function deleteLetterById(id: string): BirthdayLetter[] {
  const existing = loadSavedLetters();
  const filtered = existing.filter((item) => item.id !== id);
  const next = filtered.length > 0 ? filtered : [DEFAULT_LETTER];
  saveAllLetters(next);
  return next;
}

export function getActiveLetterId(): string {
  try {
    return localStorage.getItem(STORAGE_KEY_ACTIVE_ID) || DEFAULT_LETTER.id;
  } catch {
    return DEFAULT_LETTER.id;
  }
}

export function setActiveLetterId(id: string): void {
  try {
    localStorage.setItem(STORAGE_KEY_ACTIVE_ID, id);
  } catch {
    // Ignore storage errors
  }
}

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64ToUtf8(base64Url: string): string {
  let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeLetterToShareUrl(letter: BirthdayLetter): {
  url: string;
  strippedCustomImages: boolean;
} {
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const fullPayload = JSON.stringify(letter);
  const encodedFull = utf8ToBase64(fullPayload);

  if (encodedFull.length <= 14000) {
    return {
      url: `${baseUrl}#carta=${encodedFull}`,
      strippedCustomImages: false,
    };
  }

  // If custom uploaded base64 photos exceed safe URL length, replace data URIs with curated art
  const fallbackArt = [
    '/src/assets/images/memory_starlight_evening_1796884505669.jpg',
    '/src/assets/images/memory_morning_coffee_1796884505143.jpg',
    '/src/assets/images/memory_botanical_garden_1796884505169.jpg',
    '/src/assets/images/hero_wax_letter_desk_1796884504482.jpg',
  ];

  const compactLetter: BirthdayLetter = {
    ...letter,
    memories: letter.memories.map((m, idx) => ({
      ...m,
      imageSrc: m.imageSrc.startsWith('data:')
        ? fallbackArt[idx % fallbackArt.length]
        : m.imageSrc,
    })),
  };

  return {
    url: `${baseUrl}#carta=${utf8ToBase64(JSON.stringify(compactLetter))}`,
    strippedCustomImages: true,
  };
}

export function decodeLetterFromHash(): BirthdayLetter | null {
  try {
    const hash = window.location.hash;
    if (!hash || !hash.includes('carta=')) {
      return null;
    }
    const raw = hash.split('carta=')[1]?.split('&')[0];
    if (!raw) return null;
    const json = base64ToUtf8(raw);
    const parsed = JSON.parse(json) as BirthdayLetter;
    if (!parsed || typeof parsed.recipientName !== 'string') {
      return null;
    }
    return {
      ...DEFAULT_LETTER,
      ...parsed,
      memories: Array.isArray(parsed.memories) ? parsed.memories : DEFAULT_LETTER.memories,
      vouchers: Array.isArray(parsed.vouchers) ? parsed.vouchers : DEFAULT_LETTER.vouchers,
      secretNotes: Array.isArray(parsed.secretNotes) ? parsed.secretNotes : DEFAULT_LETTER.secretNotes,
    };
  } catch {
    return null;
  }
}

export async function compressImageFile(file: File, maxWidth = 640): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la imagen'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagen no válido'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
