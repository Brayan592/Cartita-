import heroWaxLetterImg from '../assets/images/hero_wax_letter_desk_1796884504482.jpg';
import memoryStarlightImg from '../assets/images/memory_starlight_evening_1796884505669.jpg';
import memoryCoffeeImg from '../assets/images/memory_morning_coffee_1796884505143.jpg';
import memoryBotanicalImg from '../assets/images/memory_botanical_garden_1796884505169.jpg';
import { BirthdayLetter, PaperTheme, SealColor, SealEmblem } from '../types/letter';

export const CURATED_ARTWORK = [
  {
    id: 'desk',
    label: 'Sobre y ramo de olivo',
    src: heroWaxLetterImg,
  },
  {
    id: 'lanterns',
    label: 'Linternas bajo las estrellas',
    src: memoryStarlightImg,
  },
  {
    id: 'coffee',
    label: 'Café de mañana y cuaderno',
    src: memoryCoffeeImg,
  },
  {
    id: 'conservatory',
    label: 'Invernadero de camelias',
    src: memoryBotanicalImg,
  },
] as const;

export const PAPER_THEMES: Record<
  PaperTheme,
  {
    name: string;
    description: string;
    pageBg: string;
    cardBg: string;
    subtleBg: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    border: string;
    isDark: boolean;
  }
> = {
  alabastro: {
    name: 'Papel Alabastro',
    description: 'Algodón cálido de archivo con tinta carbón',
    pageBg: 'bg-[#FBF9F5]',
    cardBg: 'bg-[#FFFFFF]',
    subtleBg: 'bg-[#F3EFE6]',
    textPrimary: 'text-[#1C1917]',
    textSecondary: 'text-[#44403C]',
    textMuted: 'text-[#78716C]',
    border: 'border-[#E6E0D5]',
    isDark: false,
  },
  nocturno: {
    name: 'Terciopelo Nocturno',
    description: 'Azul noche profundo con tinta marfil',
    pageBg: 'bg-[#10131C]',
    cardBg: 'bg-[#171B26]',
    subtleBg: 'bg-[#1E2330]',
    textPrimary: 'text-[#F5F1E8]',
    textSecondary: 'text-[#D6CFC2]',
    textMuted: 'text-[#9A9488]',
    border: 'border-[#2A3042]',
    isDark: true,
  },
  botanico: {
    name: 'Lino Botánico',
    description: 'Salvia pálida con calma de invernadero',
    pageBg: 'bg-[#F4F6F1]',
    cardBg: 'bg-[#FCFDFB]',
    subtleBg: 'bg-[#E9EDE4]',
    textPrimary: 'text-[#18221A]',
    textSecondary: 'text-[#3B4A3E]',
    textMuted: 'text-[#6A786D]',
    border: 'border-[#D9E0D2]',
    isDark: false,
  },
  atardecer: {
    name: 'Seda Dorada',
    description: 'Crema champán con luz de atardecer',
    pageBg: 'bg-[#FAF5EB]',
    cardBg: 'bg-[#FFFDF9]',
    subtleBg: 'bg-[#F2E9D8]',
    textPrimary: 'text-[#241B14]',
    textSecondary: 'text-[#524336]',
    textMuted: 'text-[#877565]',
    border: 'border-[#E6DAC6]',
    isDark: false,
  },
};

export const SEAL_COLORS: Record<
  SealColor,
  {
    name: string;
    waxBase: string;
    waxDark: string;
    waxLight: string;
    accentBg: string;
    accentHover: string;
    accentText: string;
    accentBorder: string;
  }
> = {
  carmesi: {
    name: 'Lacre Carmesí',
    waxBase: '#9F1239',
    waxDark: '#680B24',
    waxLight: '#BE123C',
    accentBg: 'bg-[#9F1239]',
    accentHover: 'hover:bg-[#881337]',
    accentText: 'text-[#9F1239]',
    accentBorder: 'border-[#9F1239]',
  },
  lapis: {
    name: 'Lapis Nocturno',
    waxBase: '#1E3A8A',
    waxDark: '#13255B',
    waxLight: '#2B4CB3',
    accentBg: 'bg-[#1E3A8A]',
    accentHover: 'hover:bg-[#172D6E]',
    accentText: 'text-[#1E3A8A]',
    accentBorder: 'border-[#1E3A8A]',
  },
  bosque: {
    name: 'Verde Bosque',
    waxBase: '#14532D',
    waxDark: '#0B351C',
    waxLight: '#1E6B3C',
    accentBg: 'bg-[#14532D]',
    accentHover: 'hover:bg-[#0F4023]',
    accentText: 'text-[#14532D]',
    accentBorder: 'border-[#14532D]',
  },
  bronce: {
    name: 'Bronce Antiguo',
    waxBase: '#92400E',
    waxDark: '#632A08',
    waxLight: '#B45309',
    accentBg: 'bg-[#92400E]',
    accentHover: 'hover:bg-[#78350F]',
    accentText: 'text-[#92400E]',
    accentBorder: 'border-[#92400E]',
  },
};

export const SEAL_EMBLEMS: { id: SealEmblem; label: string }[] = [
  { id: 'estrella', label: 'Estrella' },
  { id: 'rosa', label: 'Rosa' },
  { id: 'luna', label: 'Luna' },
  { id: 'corazon', label: 'Corazón' },
  { id: 'olivo', label: 'Olivo' },
];

export const DEFAULT_LETTER: BirthdayLetter = {
  id: 'carta-especial-01',
  recipientName: 'Alguien muy especial',
  recipientSubtitle: 'Para ti, que siempre ocupas un lugar especial en mis recuerdos',
  senderName: '¡TQM! ❤️',
  dateLabel: 'Hoy, en tu cumpleaños',
  editionLabel: 'Carta Sincera de Cumpleaños',
  headline: 'Feliz cumpleaños, con algo que guardé en el corazón',
  openingParagraph:
    'Primeramente, ¡feliz cumpleaños! Espero que te la pases increíble, rodeada de tu familia, amigos y de todas las personas que te queremos. Deseo de corazón que este nuevo año de vida esté lleno de momentos bonitos, alegrías y muchas cosas buenas para ti.',
  bodyParagraphs: [
    'Quiero que sepas que siempre has sido una persona muy especial para mí. Aunque a veces pasemos mucho tiempo sin hablar o perdamos un poco el contacto, quiero que sepas que siempre te recuerdo con muchísimo cariño. Hay personas que, sin importar cuánto tiempo pase, siguen ocupando un lugar especial en nuestros recuerdos, y tú eres una de ellas.',
    'Admiro mucho tu manera de ser, tu carisma y esa sonrisa tan característica que te distingue y que te hace ser alguien tan especial para mí.',
    'También quiero confesarte algo que quizá debí decirte hace tiempo: desde hace algún tiempo llegaste a gustarme, pero nunca me atreví a decírtelo porque, sencillamente, pensé que ese sentimiento no era mutuo. Y, siendo sincero, hoy me arrepiento un poquito de no haber tenido el valor de expresarlo antes.',
    'Por último, quiero que recuerdes que siempre podrás contar conmigo cuando lo necesites. Nunca cambies esa bonita manera de ser que te caracteriza, sigue persiguiendo tus sueños y, sobre todo, nunca dejes de ser tú misma.',
  ],
  pullQuote:
    '«Hay personas que, sin importar cuánto tiempo pase, siguen ocupando un lugar especial en nuestros recuerdos, y tú eres una de ellas.»',
  closingLine: 'Te deseo lo mejor hoy y siempre.',
  postscript: 'P.D. No olvides pedir tu deseo al final de esta carta; me alegra muchísimo celebrar tu vida.',
  paperTheme: 'alabastro',
  sealColor: 'carmesi',
  sealEmblem: 'corazon',
  melody: 'cumpleanos',
  memories: [
    {
      id: 'mem-1',
      title: 'Esa sonrisa tan característica',
      dateLocation: 'Recuerdos · Siempre presente',
      caption: 'Admiro muchísimo tu carisma y esa forma única de iluminar cualquier momento cuando sonríes.',
      imageSrc: CURATED_ARTWORK[1].src,
    },
    {
      id: 'mem-2',
      title: 'Un cariño que no entiende de distancias',
      dateLocation: 'En el tiempo · Sin olvidar',
      caption: 'Aunque pasen los días sin hablar, el afecto genuino permanece intacto en cada recuerdo.',
      imageSrc: CURATED_ARTWORK[2].src,
    },
    {
      id: 'mem-3',
      title: 'Lo que florece cuando eres tú misma',
      dateLocation: 'Hoy · Nuevo año de vida',
      caption: 'Que nunca cambies esa bonita manera de ser que te hace tan inolvidable y especial.',
      imageSrc: CURATED_ARTWORK[3].src,
    },
  ],
  vouchers: [],
  secretNotes: [
    {
      id: 'sec-1',
      label: 'Lo que callé antes',
      message: 'Hoy preferí ser valiente y decírtelo de frente: llegaste a gustarme mucho y admirarte sigue siendo fácil.',
    },
    {
      id: 'sec-2',
      label: 'Mi promesa para ti',
      message: 'Pase lo que pase, siempre tendrás en mí a alguien que se alegra por tus sueños y te quiere bien.',
    },
  ],
  candleBlown: false,
  wishSaved: '',
  updatedAt: Date.now(),
};

export interface LetterTemplate {
  id: string;
  label: string;
  description: string;
  patch: Partial<BirthdayLetter>;
}

export const LETTER_TEMPLATES: LetterTemplate[] = [
  {
    id: 'romantica',
    label: 'Romántica y Eterna',
    description: 'Tono íntimo, cálido y poético para tu pareja o persona amada.',
    patch: {
      recipientSubtitle: 'Para el amor de mis días',
      editionLabel: 'Carta Íntima de Cumpleaños',
      headline: 'Gracias por llenar mis días de calma, luz y aventura',
      openingParagraph:
        'Hoy el mundo celebra que existes, y yo celebro el privilegio inmenso de caminar a tu lado. No hace falta esperar una fecha especial para admirarte, pero hoy quiero decírtelo sin prisa: eres lo más bonito que me ha pasado.',
      bodyParagraphs: [
        'Me enamora la forma en que iluminas cada habitación cuando ríes, la ternura con la que cuidas los pequeños detalles y esa fuerza silenciosa que te hace única.',
        'Que este nuevo año nos regale muchos amaneceres lentos, viajes con mapas doblados, cenas improvisadas y la alegría intacta de seguir eligiéndonos cada día.',
      ],
      pullQuote: '«Si pudiera volver a elegir en cualquier vida, te buscaría primero para celebrar cada cumpleaños contigo.»',
      closingLine: 'Tuyo siempre, hoy y en todos tus cumpleaños por venir,',
      postscript: 'P.D. Mira los vales al final de la carta; el primero ya te está esperando hoy mismo.',
      paperTheme: 'alabastro',
      sealColor: 'carmesi',
      sealEmblem: 'corazon',
    },
  },
  {
    id: 'amistad',
    label: 'Mejor Amiga / Amigo',
    description: 'Cómplice, luminosa y llena de gratitud por tantos años juntos.',
    patch: {
      recipientSubtitle: 'Para mi cómplice de vida y mil batallas',
      editionLabel: 'Edición Amistad Incondicional',
      headline: 'Por otro año de risas imposibles y amistad verdadera',
      openingParagraph:
        'Dicen que los amigos son la familia que uno elige con el corazón, y si volviera a elegir mil veces, te volvería a escoger sin dudarlo. Hoy brindamos por ti, por tu locura hermosa y por todo lo que hemos sobrevivido juntos.',
      bodyParagraphs: [
        'Gracias por estar en las madrugadas difíciles, en los ataques de risa en lugares serios y en cada locura que parecía imposible hasta que la hicimos realidad.',
        'Te deseo un año lleno de metas cumplidas, paz en el corazón, aventuras épicas y cafés eternos para contárnoslo todo.',
      ],
      pullQuote: '«Crecimos juntos, cambiamos mil veces, pero contigo la risa siempre suena igual de honesta.»',
      closingLine: 'Con admiración y un abrazo enorme,',
      postscript: 'P.D. Prometo no cantar tan desafinado cuando soples la vela al final.',
      paperTheme: 'atardecer',
      sealColor: 'bronce',
      sealEmblem: 'olivo',
    },
  },
  {
    id: 'nocturna',
    label: 'Estelar y Nocturna',
    description: 'Elegancia de medianoche con tinta marfil y deseos bajo las estrellas.',
    patch: {
      recipientSubtitle: 'Bajo el mismo cielo de cumpleaños',
      editionLabel: 'Edición Nocturna · Estrellas',
      headline: 'Que nunca te falte cielo limpio ni estrellas por alcanzar',
      openingParagraph:
        'Hay personas que brillan como faros discretos en medio de la noche: no hacen ruido, pero orientan el camino de todos los que las quieren. Tú eres exactamente esa luz.',
      bodyParagraphs: [
        'En este nuevo ciclo, deseo que tus sueños encuentren caminos abiertos y que cada paso te acerque a la versión más libre y feliz de ti.',
        'Nunca dudes de lo valiosa que es tu huella en este mundo y en quienes te admiramos desde cerca.',
      ],
      pullQuote: '«Que cada vela encendida esta noche sea un recordatorio de todo lo luminoso que aún está por llegar.»',
      closingLine: 'Con todo mi afecto bajo las estrellas,',
      postscript: 'P.D. Guarda silencio un segundo antes de soplar la vela: el universo escucha.',
      paperTheme: 'nocturno',
      sealColor: 'lapis',
      sealEmblem: 'luna',
    },
  },
  {
    id: 'botanica',
    label: 'Botánica y Serena',
    description: 'Para un ser querido especial: madre, hermana, abuela o alguien muy querido.',
    patch: {
      recipientSubtitle: 'Con gratitud infinita en tu día',
      editionLabel: 'Cuaderno de Gratitud',
      headline: 'Floreces con calma y haces florecer a quienes te rodean',
      openingParagraph:
        'Quise regalarte unas palabras que no se marchiten con los días. Como un jardín cuidado con paciencia, tu cariño ha dejado raíces profundas y flores hermosas en nuestra vida.',
      bodyParagraphs: [
        'Gracias por tu ejemplo, tu dulzura y por enseñarme que la verdadera grandeza vive en los gestos sencillos hechos con amor.',
        'Deseo que este nuevo año de vida te traiga salud plena, tardes serenas al sol y mucha alegría compartida.',
      ],
      pullQuote: '«Tu presencia es ese lugar tranquilo donde todo vuelve a tener sentido.»',
      closingLine: 'Con todo mi amor y agradecimiento,',
      postscript: 'P.D. Esta carta es tuya para guardarla e imprimirla cuando quieras volver a leerla.',
      paperTheme: 'botanico',
      sealColor: 'bosque',
      sealEmblem: 'rosa',
    },
  },
];
