export type Language = 'en' | 'mr';

export interface LocalizedText {
  en: string;
  mr: string;
}

export type EventIconName =
  | 'sparkles'
  | 'cake'
  | 'utensils'
  | 'music'
  | 'camera'
  | 'gift';

export interface ScheduleEvent {
  id: string;
  title: LocalizedText;
  time: LocalizedText;
  description: LocalizedText;
  icon: EventIconName;
}

export interface MilestoneEntry {
  month: number;
  label: LocalizedText;
  photo: string;
}

export interface CalendarDetails {
  title: LocalizedText;
  description: LocalizedText;
  location: LocalizedText;
  startISO: string;
  endISO: string;
}

export interface Invite {
  childName: LocalizedText;
  initial: LocalizedText;
  age: number;
  dateISO: string;
  dateDisplay: LocalizedText;
  timeDisplay: LocalizedText;
  dateParts: {
    day: LocalizedText;
    month: LocalizedText;
    year: LocalizedText;
  };
  dateRevealTitle: LocalizedText;
  dateRevealHint: LocalizedText;
  saveTheDateButton: LocalizedText;
  milestonesTitle: LocalizedText;
  milestonesSwipeHint: LocalizedText;
  eventsTitle: LocalizedText;
  eventsSectionLabels: {
    venueHeading: LocalizedText;
    timeHeading: LocalizedText;
    funHeading: LocalizedText;
    funDescription: LocalizedText;
    dressCodeHeading: LocalizedText;
    mapButton: LocalizedText;
    addToCalendar: LocalizedText;
    rsvpWhatsApp: LocalizedText;
  };
  venue: LocalizedText;
  venueAddress: LocalizedText;
  city: LocalizedText;
  mapUrl: string;
  calendar: CalendarDetails;
  parents: LocalizedText;
  grandparents: LocalizedText;
  familyTitle: LocalizedText;
  familyFrom: LocalizedText;
  familyMessage: LocalizedText;
  familyMessageLines: readonly LocalizedText[];
  events: readonly ScheduleEvent[];
  dressCode: {
    title: LocalizedText;
    description: LocalizedText;
  };
  rsvp: {
    whatsappNumber: string;
    prefilledMessage: LocalizedText;
  };
  thankYou: {
    heading: LocalizedText;
    message: LocalizedText;
    subtitle: LocalizedText;
    signature: LocalizedText;
    shareButton: LocalizedText;
    linkCopied: LocalizedText;
    backToTop: LocalizedText;
  };
  milestones: readonly MilestoneEntry[];
  coverEyebrow: LocalizedText;
  coverTitle: LocalizedText;
  coverTagline: LocalizedText;
  tapToLiftOff: LocalizedText;
  preloaderText: LocalizedText;
  heroLead: LocalizedText;
  turnsOneLabel: LocalizedText;
  heroPhoto: string;
  scrollHint: LocalizedText;
  countdownLabels: {
    days: LocalizedText;
    hours: LocalizedText;
    minutes: LocalizedText;
    seconds: LocalizedText;
    celebratingNow: LocalizedText;
  };
  audioSrc: string;
}

export const INVITE: Invite = {
  childName: {
    en: 'Aarav',
    mr: 'आरव',
  },
  initial: {
    en: 'A',
    mr: 'आ',
  },
  age: 1,
  dateISO: '2027-01-24T17:30:00+05:30',
  dateDisplay: {
    en: 'Sunday, 24 January 2027',
    mr: 'रविवार, २४ जानेवारी २०२७', // TODO: review
  },
  timeDisplay: {
    en: '5:00 PM onward',
    mr: 'संध्याकाळी ५:०० वाजता पुढे', // TODO: review
  },
  dateParts: {
    day: { en: '24', mr: '२४' },
    month: { en: 'JAN', mr: 'जाने' },
    year: { en: '2027', mr: '२०२७' },
  },
  dateRevealTitle: {
    en: 'Pop the balloon!',
    mr: 'फुगा फोडा!', // TODO: review
  },
  dateRevealHint: {
    en: 'tap each one',
    mr: 'प्रत्येक फुग्यावर टॅप करा', // TODO: review
  },
  saveTheDateButton: {
    en: 'Save the date',
    mr: 'तारीख जतन करा', // TODO: review
  },
  milestonesTitle: {
    en: 'Growing up, month by month',
    mr: 'महिन्यागणिक वाढणारी गोड पावले', // TODO: review
  },
  milestonesSwipeHint: {
    en: 'swipe',
    mr: 'स्वाइप करा', // TODO: review
  },
  eventsTitle: {
    en: 'The Party Plan',
    mr: 'पार्टीचे नियोजन', // TODO: review
  },
  eventsSectionLabels: {
    venueHeading: { en: 'Venue', mr: 'ठिकाण' },
    timeHeading: { en: 'Time', mr: 'वेळ' },
    funHeading: { en: 'Fun', mr: 'मजा आणि खेळ' }, // TODO: review
    funDescription: {
      en: 'Cake cutting, games, dinner',
      mr: 'केक कटिंग, खेळ आणि स्नेहभोजन', // TODO: review
    },
    dressCodeHeading: { en: 'Dress Code', mr: 'पोशाख' },
    mapButton: { en: 'Open Map', mr: 'नकाशा पहा' }, // TODO: review
    addToCalendar: { en: 'Add to Calendar', mr: 'कॅलेंडरमध्ये जोडा' }, // TODO: review
    rsvpWhatsApp: { en: 'RSVP on WhatsApp', mr: 'WhatsApp वर RSVP करा' }, // TODO: review
  },
  venue: {
    en: 'The Orchid Garden Lawn',
    mr: 'ऑर्किड गार्डन लॉन', // TODO: review
  },
  venueAddress: {
    en: '14, Baner Road, Near Balewadi High Street',
    mr: '१४, बाणेर रोड, बालेवाडी हाय स्ट्रीट जवळ', // TODO: review
  },
  city: {
    en: 'Pune',
    mr: 'पुणे',
  },
  mapUrl: 'https://maps.google.com',
  calendar: {
    title: {
      en: "Aarav's 1st Birthday Celebration",
      mr: 'आरवचा पहिला वाढदिवस सोहळा', // TODO: review
    },
    description: {
      en: 'Join us for cake cutting, games, and dinner as Aarav turns ONE!',
      mr: 'आरवच्या पहिल्या वाढदिवसानिमित्त केक कटिंग, खेळ आणि स्नेहभोजनासाठी नक्की या!', // TODO: review
    },
    location: {
      en: 'The Orchid Garden Lawn, Pune',
      mr: 'ऑर्किड गार्डन लॉन, पुणे', // TODO: review
    },
    startISO: '2027-01-24T17:00:00+05:30',
    endISO: '2027-01-24T21:00:00+05:30',
  },
  parents: {
    en: 'Priya & Rohan Deshmukh',
    mr: 'प्रिया आणि रोहन देशमुख', // TODO: review
  },
  grandparents: {
    en: 'Sunita & Ashok Deshmukh',
    mr: 'सुनीता आणि अशोक देशमुख', // TODO: review
  },
  familyTitle: {
    en: 'With love',
    mr: 'सप्रेम निमंत्रण', // TODO: review
  },
  familyFrom: {
    en: 'With love from',
    mr: 'सप्रेम', // TODO: review
  },
  familyMessage: {
    en: 'Our little star is turning one, and we would love for you to be part of this special day.',
    mr: 'आमचा छोटा तारा एक वर्षाचा होत आहे, आणि या खास दिवशी तुम्ही आमच्यासोबत असावे अशी आमची मनापासून इच्छा आहे.', // TODO: review
  },
  familyMessageLines: [
    {
      en: 'Our little star is turning one,',
      mr: 'आमचा छोटा तारा एक वर्षाचा होत आहे,', // TODO: review
    },
    {
      en: 'and we would love for you to be part of this special day.',
      mr: 'आणि या खास दिवशी तुम्ही आमच्यासोबत असावे अशी आमची मनापासून इच्छा आहे.', // TODO: review
    },
  ],
  events: [
    {
      id: 'welcome',
      title: {
        en: 'Welcome & High Tea',
        mr: 'स्वागत आणि अल्पोपहार', // TODO: review
      },
      time: {
        en: '5:30 PM',
        mr: 'संध्या. ५:३० वा.', // TODO: review
      },
      description: {
        en: 'Warm greetings, snacks, and playful warm-up corners for kids.',
        mr: 'आगंतुक स्वागत, खाऊ आणि लहान मुलांसाठी मजेशीर खेळ.', // TODO: review
      },
      icon: 'sparkles',
    },
    {
      id: 'games',
      title: {
        en: 'Fun & Balloon Magic',
        mr: 'खेळ आणि जादूचे प्रयोग', // TODO: review
      },
      time: {
        en: '6:15 PM',
        mr: 'संध्या. ६:१५ वा.', // TODO: review
      },
      description: {
        en: 'Bubble show, games, and giggles for little ones and families.',
        mr: 'सर्व कुटुंबासाठी आणि मुलांसाठी मजेशीर खेळ व बबल शो.', // TODO: review
      },
      icon: 'music',
    },
    {
      id: 'cake',
      title: {
        en: 'Cake Cutting & Blessings',
        mr: 'केक कटिंग आणि आशीर्वाद', // TODO: review
      },
      time: {
        en: '7:00 PM',
        mr: 'सायं. ७:०० वा.', // TODO: review
      },
      description: {
        en: 'Sing Happy Birthday as Aarav makes his very first birthday wish.',
        mr: 'आरवचा पहिला वाढदिवस केक कापून आणि शुभेच्छांनी साजरा करूया.', // TODO: review
      },
      icon: 'cake',
    },
    {
      id: 'dinner',
      title: {
        en: 'Family Dinner',
        mr: 'स्नेहभोजन', // TODO: review
      },
      time: {
        en: '7:45 PM',
        mr: 'रात्री ७:४५ वा.', // TODO: review
      },
      description: {
        en: 'Delicious dinner and sweet treats shared together.',
        mr: 'सर्वांनी एकत्र येऊन स्वादिष्ट स्नेहभोजनाचा आनंद घेऊया.', // TODO: review
      },
      icon: 'utensils',
    },
  ],
  dressCode: {
    title: {
      en: 'Pastel Sky & Cream',
      mr: 'पेस्टल निळा आणि क्रीम रंग', // TODO: review
    },
    description: {
      en: 'Wear pastels or come in your comfiest outfit.',
      mr: 'पेस्टल रंगाचे किंवा तुम्हाला आरामदायी वाटेल असे कपडे परिधान करा.', // TODO: review
    },
  },
  rsvp: {
    whatsappNumber: '919999999999',
    prefilledMessage: {
      en: "Hi! We are excited to join Aarav's 1st Birthday celebration!",
      mr: 'नमस्कार! आम्ही आरवच्या पहिल्या वाढदिवसाच्या सोहळ्याला नक्की येणार आहोत!', // TODO: review
    },
  },
  thankYou: {
    heading: {
      en: 'Thank you for coming.',
      mr: 'आपल्या उपस्थितीबद्दल मनःपूर्वक धन्यवाद.', // TODO: review
    },
    message: {
      en: 'Thank you for coming. Your blessings mean the world.',
      mr: 'आपल्या उपस्थितीबद्दल धन्यवाद. तुमचे आशीर्वाद आमच्यासाठी खूप मोलाचे आहेत.', // TODO: review
    },
    subtitle: {
      en: "Can't wait to see you there!",
      mr: 'तुम्हाला भेटण्याची आम्ही आतुरतेने वाट पाहत आहोत!', // TODO: review
    },
    signature: {
      en: "With love, Aarav's family",
      mr: 'सप्रेम, आरवचे कुटुंबीय', // TODO: review
    },
    shareButton: {
      en: 'Share this invitation',
      mr: 'हे निमंत्रण शेअर करा', // TODO: review
    },
    linkCopied: {
      en: 'Invitation link copied!',
      mr: 'निमंत्रणाची लिंक कॉपी झाली!', // TODO: review
    },
    backToTop: {
      en: 'Back to top',
      mr: 'वर जा', // TODO: review
    },
  },
  milestones: [
    {
      month: 1,
      label: { en: 'Month 1', mr: 'महिना १' }, // TODO: review
      photo: '/milestones/month-01.jpg',
    },
    {
      month: 2,
      label: { en: 'Month 2', mr: 'महिना २' }, // TODO: review
      photo: '/milestones/month-02.jpg',
    },
    {
      month: 3,
      label: { en: 'Month 3', mr: 'महिना ३' }, // TODO: review
      photo: '/milestones/month-03.jpg',
    },
    {
      month: 4,
      label: { en: 'Month 4', mr: 'महिना ४' }, // TODO: review
      photo: '/milestones/month-04.jpg',
    },
    {
      month: 5,
      label: { en: 'Month 5', mr: 'महिना ५' }, // TODO: review
      photo: '/milestones/month-05.jpg',
    },
    {
      month: 6,
      label: { en: 'Month 6', mr: 'महिना ६' }, // TODO: review
      photo: '/milestones/month-06.jpg',
    },
    {
      month: 7,
      label: { en: 'Month 7', mr: 'महिना ७' }, // TODO: review
      photo: '/milestones/month-07.jpg',
    },
    {
      month: 8,
      label: { en: 'Month 8', mr: 'महिना ८' }, // TODO: review
      photo: '/milestones/month-08.jpg',
    },
    {
      month: 9,
      label: { en: 'Month 9', mr: 'महिना ९' }, // TODO: review
      photo: '/milestones/month-09.jpg',
    },
    {
      month: 10,
      label: { en: 'Month 10', mr: 'महिना १०' }, // TODO: review
      photo: '/milestones/month-10.jpg',
    },
    {
      month: 11,
      label: { en: 'Month 11', mr: 'महिना ११' }, // TODO: review
      photo: '/milestones/month-11.jpg',
    },
    {
      month: 12,
      label: { en: 'Month 12', mr: 'महिना १२' }, // TODO: review
      photo: '/milestones/month-12.jpg',
    },
  ],
  coverEyebrow: {
    en: "You're invited to",
    mr: 'आपणास सस्नेह निमंत्रण', // TODO: review
  },
  coverTitle: {
    en: "Aarav's 1st Birthday",
    mr: 'आरवचा पहिला वाढदिवस', // TODO: review
  },
  coverTagline: {
    en: 'is turning ONE!',
    mr: 'पहिला वाढदिवस साजरा करत आहे!', // TODO: review
  },
  tapToLiftOff: {
    en: 'Tap to lift off!',
    mr: 'उड्डाण करण्यासाठी टॅप करा!', // TODO: review
  },
  preloaderText: {
    en: 'Packing the balloon…',
    mr: 'फुगा भरत आहोत…', // TODO: review
  },
  heroLead: {
    en: 'Come celebrate with us',
    mr: 'आमच्यासोबत आनंद साजरा करण्यासाठी नक्की या', // TODO: review
  },
  turnsOneLabel: {
    en: 'turns ONE!',
    mr: 'पहिला वाढदिवस!', // TODO: review
  },
  heroPhoto: '/baby-photo.jpg',
  scrollHint: {
    en: 'Scroll down for details',
    mr: 'तपशीलासाठी खाली स्क्रोल करा', // TODO: review
  },
  countdownLabels: {
    days: { en: 'Days', mr: 'दिवस' },
    hours: { en: 'Hours', mr: 'तास' },
    minutes: { en: 'Mins', mr: 'मिनिटे' },
    seconds: { en: 'Secs', mr: 'सेकंद' },
    celebratingNow: {
      en: 'Today is the day!',
      mr: 'आज तो खास दिवस आहे!', // TODO: review
    },
  },
  audioSrc: '/audio/lullaby.mp3',
};

function findPlaceholders(value: unknown, path: string, matches: string[]): void {
  if (typeof value === 'string') {
    if (value.includes('[')) {
      matches.push(`${path}: "${value}"`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => findPlaceholders(item, `${path}[${index}]`, matches));
    return;
  }
  if (value !== null && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      findPlaceholders(nested, path ? `${path}.${key}` : key, matches);
    }
  }
}

if (import.meta.env.DEV) {
  const unresolved: string[] = [];
  findPlaceholders(INVITE, 'INVITE', unresolved);
  if (unresolved.length > 0) {
    console.warn(
      '[invite.ts] Unresolved "[" placeholder(s) found:\n' + unresolved.join('\n')
    );
  }
}
