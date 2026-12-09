export const CONTACT_NUMBERS = {
  primary: '9871544832',
  secondary: '9599637062',
} as const;

export function buildWhatsAppUrl(message: string, phone: string = CONTACT_NUMBERS.primary): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const fullPhone = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
  return `https://wa.me/${fullPhone}?text=${encodeURIComponent(message)}`;
}

export type TabKey = 'weddings' | 'events' | 'catering' | 'celebrations' | 'more-services';

export interface ShowcaseCard {
  id: string;
  kicker: string;
  title: string;
  meta: string;
  description: string;
  image: string;
  video?: string;
  imageClass?: string;
}

export interface PackageTier {
  tier: 'Signature' | 'Royal' | 'Imperial';
  capacity: string;
  tagline: string;
  featured?: boolean;
  highlights: string[];
}

export interface ScrollingTabConfig {
  id: TabKey;
  label: string;
  eyebrow: string;
  headline: string;
  summary: string;
  cards: ShowcaseCard[];
  haldiMehendiSangeet?: {
    eyebrow: string;
    headline: string;
    summary: string;
    cards: ShowcaseCard[];
  };
  packages: [PackageTier, PackageTier, PackageTier];
}

const IMAGES = {
  archway: '/src/assets/images/hero_clean_archway_1796661313255.jpg',
  sangeet: '/src/assets/images/wedding_sangeet_stage_1796661312252.jpg',
  gala: '/src/assets/images/event_gala_banquet_1796661312808.jpg',
  buffet: '/src/assets/images/catering_royal_buffet_1796661312997.jpg',
  chaat: '/src/assets/images/catering_live_chaat_1796661313432.jpg',
  weddingHaldiUrlis: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.30.48_AM__1__6cbfc95e.jpeg',
  weddingMehendiArch: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.30.48_AM__2__e81d53bf.jpeg',
  weddingHaldiKitesBackdrop: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.34_PM__1__1527c8a6.jpeg',
  weddingHaldiNeonRing: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.34_PM_8cffb748.jpeg',
  weddingHaldiLotusSeat: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.30.47_AM__1__2945e461.jpeg',
  weddingHaldiDualUrliPavilion: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.30.48_AM_69f88bdc.jpeg',
  weddingHomeYellowGreenFacade: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.35_PM_d1650d5e.jpeg',
  weddingHomeBlueYellowFacade: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.36_PM_f9902eaa.jpeg',
  weddingSangeetPeachBanquet: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.44_PM_a3c6fa74.jpeg',
  weddingSangeetPastelStage: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.46_PM_291ac3e3.jpeg',
  weddingTentWalkthroughVideo: '/assets/aistudio/WhatsApp_Video_2026-04-24_at_11.29.20_AM_cfc8dccb.mp4',
  weddingEntranceTunnel: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.50_AM_ea7c96c3.jpeg',
  weddingTwinArches: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.49_AM__1__5942c583.jpeg',
  weddingFiveArchCanopy: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.48_AM__2__ce408104.jpeg',
  weddingVelvetWisteriaWide: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.48_AM__1__f091623d.jpeg',
  weddingGoldDeepamMandap: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.47_AM__1__0ac88907.jpeg',
  eventCrimsonGlitterStage: '/assets/aistudio/WhatsApp_Image_2026-02-23_at_3.48.24_PM__1__707f92a6.jpeg',
  eventSector34Tunnel: '/assets/aistudio/WhatsApp_Image_2026-02-23_at_3.48.24_PM_2f957698.jpeg',
  eventEmeraldCourtyard: '/assets/aistudio/WhatsApp_Image_2026-02-23_at_3.48.25_PM_1fd7c8ba.jpeg',
  eventPeachCourtyardPassage: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.42_PM_88a9cc65.jpeg',
  eventYellowRibbonBanquet: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.46_PM__1__3b6a606d.jpeg',
  eventRainbowPandal: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.49_PM_b86d096e.jpeg',
  eventMintJaaliLounge: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.53_PM_cd064793.jpeg',
  eventLanternLawnMarquee: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.54_PM_71ac95f7.jpeg',
  eventGaneshaCeremonyHall: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.55_PM_1a906606.jpeg',
  eventMughalMuralStage: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.47.00_PM_4cd3f10d.jpeg',
  eventRadhikaSageTunnel: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.47.03_PM_2acb326a.jpeg',
  eventLanternStageSoiree: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.21_AM__1__42e34223.jpeg',
  eventAerialGardenPavilion: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.22_AM__1__4215ba6d.jpeg',
  eventChampagneCanopyLawn: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.24_AM__2__b500f1c7.jpeg',
  eventCourtyardJhula: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.32_AM_b53ba90e.jpeg',
  eventMapleLeafTunnel: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.35_AM__1__6cae8197.jpeg',
  eventTealRibbonStage: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.35_AM_2aaa759c.jpeg',
  eventTealLawnGala: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.42_AM__1__b884ae85.jpeg',
  eventAutumnArchGala: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.42_AM__2__93b6df7f.jpeg',
  eventMarigoldJhulaUmbrellas: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.46_AM_3707b2cb.jpeg',
  eventBlushHydrangeaGate: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.30.46_AM__2__87793c7b.jpeg',
  eventWhiteTripleBayStage: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.30.46_AM_bc0a9fd9.jpeg',
  eventPinkRibbonHall: '/assets/aistudio/WhatsApp_Image_2026-04-23_at_10.46.56_PM_c38ee925.jpeg',
  eventHaloFlowerStage: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.26_AM__1__5a288764.jpeg',
  eventChampagneFiligreeStage: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.30_AM__1__ac4641de.jpeg',
  eventEmeraldChandelierStage: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.41_AM_47819c62.jpeg',
  cateringJuiceBarVideo: '/assets/aistudio/WhatsApp_Video_2026-06-01_at_12.52.55_PM__5__69ac7d0d.mp4',
  cateringCounterLineVideo: '/assets/aistudio/WhatsApp_Video_2026-06-01_at_12.52.55_PM__8__8c07d29c.mp4',
  cateringBuffetDiningVideo: '/assets/aistudio/WhatsApp_Video_2026-06-01_at_12.52.55_PM__7__615055c1.mp4',
  achievementBharatVikasAward: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.29.29_AM__2__5b2f13b6.jpeg',
  achievementCivicFelicitation: '/assets/aistudio/WhatsApp_Image_2026-04-24_at_11.30.47_AM_662e9a68.jpeg',
};

export const HERO_BOTTOM_CARDS: Array<{ id: TabKey; label: string; image: string }> = [
  { id: 'weddings', label: 'WEDDINGS', image: IMAGES.weddingEntranceTunnel },
  { id: 'events', label: 'EVENTS', image: IMAGES.archway },
  { id: 'catering', label: 'CATERING', image: IMAGES.buffet },
  { id: 'celebrations', label: 'CELEBRATIONS', image: IMAGES.gala },
  { id: 'more-services', label: 'MORE SERVICES', image: IMAGES.chaat },
];

export const SCROLLING_TABS: Record<TabKey, ScrollingTabConfig> = {
  weddings: {
    id: 'weddings',
    label: 'Weddings',
    eyebrow: 'Bespoke Bridal, Haldi, Mehendi & Mandap Architecture',
    headline: 'Grand Indian Weddings Crafted with Royal Precision',
    summary:
      'From sunlit Haldi urlis and vibrant Mehendi floral arches to traditional sacred mandaps, crystal-chandelier walkways, and velvet reception stages, every installation is crafted in-house.',
    cards: [
      {
        id: 'w-4',
        kicker: '01 · Grand Entrance',
        title: 'Mirrored Pedestals & Chandelier Walkway',
        meta: 'Shimmer Drapery · Illuminated Tunnel',
        description:
          'Teal and champagne-shimmer welcome archway leading through floral arches, mirrored table risers, and warm chandeliers.',
        image: IMAGES.weddingEntranceTunnel,
        imageClass: 'object-center',
      },
      {
        id: 'w-6',
        kicker: '02 · Royal Jaali Stage',
        title: 'Twin Backlit Jaali Floral Arches',
        meta: 'Hanging Chandeliers · Carved Loveseat',
        description:
          'Dual illuminated filigree arches adorned with jewel-toned florals, hanging crystal chandeliers, and a carved royal sofa.',
        image: IMAGES.weddingTwinArches,
        imageClass: 'object-center',
      },
      {
        id: 'w-8',
        kicker: '03 · Starlit Reception',
        title: 'Five-Arch Botanical & Candlelit Stage',
        meta: 'Fairy-Light Canopy · Tiered Chandeliers',
        description:
          'Five floral arches with suspended chandeliers set in front of a glowing candle wall, shimmer drapery, and a golden chaise.',
        image: IMAGES.weddingFiveArchCanopy,
        imageClass: 'object-center',
      },
      {
        id: 'w-9',
        kicker: '04 · Grand Wisteria Stage',
        title: 'Full-Span Velvet & Wisteria Pavilion',
        meta: 'Classical Urn Florals · Scenic Framing',
        description:
          'Monumental hall-wide stage framed in rich velvet curtains, overhanging blossom sprays, white urn arrangements, and ivory seating.',
        image: IMAGES.weddingVelvetWisteriaWide,
        imageClass: 'object-center',
      },
      {
        id: 'w-12',
        kicker: '05 · Vedic Ceremony',
        title: 'Golden Deepam Panel & Ivory Mandap',
        meta: 'Brass Lamp Backdrop · Gilded Seating',
        description:
          'Sunlit ivory and gold pleated mandap featuring sacred temple & brass deepam panels paired with gilded ceremonial seating.',
        image: IMAGES.weddingGoldDeepamMandap,
        imageClass: 'object-[66%_45%]',
      },
    ],
    haldiMehendiSangeet: {
      eyebrow: 'Sunlit Rituals & Festive Pre-Wedding Decor',
      headline: 'Haldi, Mehendi & Sangeet Celebrations',
      summary:
        'Vibrant marigold canopies, neon Haldi floral rings, lotus seating pavilions, festive home facade draping, and Sangeet celebration tents.',
      cards: [
        {
          id: 'hms-1',
          kicker: '01 · Haldi Ceremony',
          title: 'Marigold Urlis & Jasmine Canopy',
          meta: 'Outdoor Lawn · Sunlit Yellow Decor',
          description:
            'Sculpted golden Haldi urlis ringed with fresh marigolds beneath cascading mogra garlands and yellow-framed foliage.',
          image: IMAGES.weddingHaldiUrlis,
          imageClass: 'object-[50%_62%]',
        },
        {
          id: 'hms-2',
          kicker: '02 · Mehendi Lounge',
          title: 'Vibrant Floral Arch & Tassel Seating',
          meta: 'Bougainvillea & Marigold · Custom Divan',
          description:
            'Lush circular flower arch paired with cascading silk tassels, bright seating cushions, and woven festive rugs.',
          image: IMAGES.weddingMehendiArch,
          imageClass: 'object-[50%_45%]',
        },
        {
          id: 'hms-3',
          kicker: '03 · Haldi & Mehendi Wall',
          title: 'Marigold Signage & Brass Urli Backdrop',
          meta: 'Yellow & Emerald Drapes · Kaleerein Kites',
          description:
            'Festive pleated backdrop crowned with marigold-and-rose borders, floral Hindi calligraphy, spinning wheels, and a sculpted brass urli.',
          image: IMAGES.weddingHaldiKitesBackdrop,
          imageClass: 'object-[50%_45%]',
        },
        {
          id: 'hms-4',
          kicker: '04 · Modern Haldi Stage',
          title: 'Neon Haldi Ring & Peach Chiffon Arch',
          meta: 'Fairy-Light Curtain · Sunlit Gerberas',
          description:
            'Glowing neon Haldi centerpiece framed by circular yellow gerbera clusters, flowing peach drape swags, and warm fairy lights.',
          image: IMAGES.weddingHaldiNeonRing,
          imageClass: 'object-[50%_42%]',
        },
        {
          id: 'hms-5',
          kicker: '05 · Floral Lotus Haldi',
          title: 'Marigold Cascade & Lotus Petal Seat',
          meta: 'Open-Air Lawn · Fresh Petal Flooring',
          description:
            'Handcrafted yellow lotus petal seating encircled by cascading marigold garlands, white rose carpets, and traditional brass bowls.',
          image: IMAGES.weddingHaldiLotusSeat,
          imageClass: 'object-[50%_58%]',
        },
        {
          id: 'hms-6',
          kicker: '06 · Royal Haldi Pavilion',
          title: 'Dual Lotus Urlis & Sunlit Yellow Canopy',
          meta: 'Jasmine Strings · Carved Royalty Chairs',
          description:
            'Twin golden lotus urlis styled beneath billowing yellow-and-ivory ceiling drapes, tall floral columns, and marigold floor borders.',
          image: IMAGES.weddingHaldiDualUrliPavilion,
          imageClass: 'object-[50%_58%]',
        },
        {
          id: 'hms-7',
          kicker: '07 · Home Facade Decor',
          title: 'Emerald & Yellow Drapery With Umbrellas',
          meta: 'Multi-Storey Drapery · Festive Umbrellas',
          description:
            'Full residential celebration facade dressed in sunlit yellow and deep emerald drapes accented with colourful decorative umbrellas.',
          image: IMAGES.weddingHomeYellowGreenFacade,
          imageClass: 'object-[50%_45%]',
        },
        {
          id: 'hms-8',
          kicker: '08 · Home Entrance Decor',
          title: 'Sky-Blue & Marigold Balcony Draping',
          meta: 'Floral Torans · Festive Umbrellas',
          description:
            'Cross-draped sky-blue and yellow fabrics paired with handmade umbrellas and lush marigold garlands framing the family entrance.',
          image: IMAGES.weddingHomeBlueYellowFacade,
          imageClass: 'object-[50%_48%]',
        },
        {
          id: 'hms-9',
          kicker: '09 · Sangeet Dining & Lounge',
          title: 'Peach & Ivory Banquet Table Styling',
          meta: 'Pleated Linen · Sangeet Stage Backdrop',
          description:
            'Coordinated round banquet tables in sunlit peach drapery with ribboned chair styling set for lively Sangeet evenings.',
          image: IMAGES.weddingSangeetPeachBanquet,
          imageClass: 'object-center',
        },
        {
          id: 'hms-10',
          kicker: '10 · Sangeet Ceremony Stage',
          title: 'Yellow-Draped Pastel Mandap Stage',
          meta: 'Flowing Ivory Canopy · Uplighting',
          description:
            'Illuminated banquet mandap framed with golden yellow side curtains, pleated white drapery, pastel ribbons, and floral clusters.',
          image: IMAGES.weddingSangeetPastelStage,
          imageClass: 'object-[34%_50%]',
        },
        {
          id: 'hms-11',
          kicker: '11 · Tent Walkthrough Video',
          title: 'Peach & Ivory Draped Celebration Tent',
          meta: 'Video Tour · Fairy-Light Ceiling & Seating',
          description:
            'Live walkthrough of our sunlit peach-and-white draped canopy tent with hanging chandeliers, fairy lights, and round table seating.',
          image: '',
          video: IMAGES.weddingTentWalkthroughVideo,
          imageClass: 'object-center',
        },
      ],
    },
    packages: [
      {
        tier: 'Signature',
        capacity: '150 – 300 Guests',
        tagline: 'Refined floral and lighting elegance for intimate single-venue weddings.',
        highlights: [
          'Bespoke floral entrance gate & welcome signage',
          'Draped floral phera mandap with seating',
          'Warm amber pin-spot & ambient tree uplighting',
          'Bride & groom stage with velvet backdrop',
        ],
      },
      {
        tier: 'Royal',
        capacity: '300 – 650 Guests',
        tagline: 'Multi-function transformation across Haldi, Sangeet & Wedding ceremonies.',
        featured: true,
        highlights: [
          'Architectural mandap with crystal chandeliers & silk drapes',
          '24+ marble plinths with golden urns & glass candles',
          'Custom mirror walkway & Varmala hydraulic stage',
          'Full floral couture + 3D spatial layout preview',
        ],
      },
      {
        tier: 'Imperial',
        capacity: '650 – 1,500+ Guests',
        tagline: 'Palatial destination-scale production for grand multi-day celebrations.',
        highlights: [
          'Full venue facade & ceiling canopy fabrication',
          'Imported floral installations & live floral walls',
          'Synchronized DMX concert lighting for Sangeet',
          'VIP lounge pavilions & 45+ specialist team',
        ],
      },
    ],
  },
  events: {
    id: 'events',
    label: 'Events',
    eyebrow: 'Corporate Galas · Milestone Soirées',
    headline: 'Distinguished Gatherings & Formal Evenings',
    summary:
      'Executive awards evenings, silver jubilees, and high-profile social galas orchestrated with cohesive staging, chandelier rigging, and warm lighting.',
    cards: [
      {
        id: 'e-1',
        kicker: '01 · Gala Banquets',
        title: 'Burgundy & Gold Candlelight Dining',
        meta: 'Round Table Styling · Brass Candelabras',
        description:
          'Crisp ivory linen, burgundy velvet runners, tall tapered gold candelabras, and crystal glassware across grand banquet floors.',
        image: IMAGES.gala,
      },
      {
        id: 'e-2',
        kicker: '02 · Stage & Keynote',
        title: 'Gold Filigree Stage & Acoustic Framing',
        meta: 'Custom Framing · Architectural Drapery',
        description:
          'Seamless stage framing combining warm gold filigree panels, velvet backdrops, and crystal chandelier illumination.',
        image: IMAGES.sangeet,
        imageClass: 'object-[42%_35%] scale-110',
      },
      {
        id: 'e-3',
        kicker: '03 · Evening Lounges',
        title: 'Lantern-Lit Courtyard Pavilion',
        meta: 'Bespoke Lounges · Ambient Lanterns',
        description:
          'Draped courtyard pavilions glowing with hanging brass lanterns, warm perimeter uplighting, and dedicated hospitality zones.',
        image: IMAGES.buffet,
        imageClass: 'object-[28%_22%] scale-120',
      },
      {
        id: 'e-4',
        kicker: '04 · Reception & Stage',
        title: 'Crimson Velvet & Chandelier Canopy',
        meta: 'Shimmer Veil · Hanging Floral Vines',
        description:
          'Crimson-and-ivory draped reception stage beneath a central crystal chandelier, pastel floral ceiling vines, and sparkling shimmer curtains.',
        image: IMAGES.eventCrimsonGlitterStage,
        imageClass: 'object-[50%_55%]',
      },
      {
        id: 'e-5',
        kicker: '05 · Noida Venue Transformation',
        title: 'Sector 34 Community Centre Entrance',
        meta: 'Mirrored Consoles · Marigold Curtain',
        description:
          'Complete outdoor entry tunnel with illuminated arches, mirrored console pedestals, cascading marigold strings, and fairy-lit drapes.',
        image: IMAGES.eventSector34Tunnel,
        imageClass: 'object-[50%_45%]',
      },
      {
        id: 'e-6',
        kicker: '06 · Garden Hospitality',
        title: 'Emerald Velvet Heritage Courtyard Dining',
        meta: 'Crimson Sashes · Outdoor Brass Heaters',
        description:
          'Scalloped sandstone arched terrace arranged with deep emerald velvet cloths, crisp ivory seating, fresh rose vases, and lawn heaters.',
        image: IMAGES.eventEmeraldCourtyard,
        imageClass: 'object-[50%_55%]',
      },
      {
        id: 'e-7',
        kicker: '07 · Covered Passage',
        title: 'Peach & Ivory Draped Reception Walkway',
        meta: 'Rose Crown Arch · Buffet Promenade',
        description:
          'Seamless pleated peach-and-white tent corridor crowned with lush pastel rose garlands guiding guests into banquet dining zones.',
        image: IMAGES.eventPeachCourtyardPassage,
        imageClass: 'object-center',
      },
      {
        id: 'e-8',
        kicker: '08 · Family Banquet Hall',
        title: 'Sunlit Yellow Ribbon Seating & Sofa Lounge',
        meta: 'White Tufted Sofas · Chafing Buffet',
        description:
          'Crisp white tufted guest sofas, yellow-sashed banquet rows, burgundy velvet drapery, and silver chafing station setup.',
        image: IMAGES.eventYellowRibbonBanquet,
        imageClass: 'object-center',
      },
      {
        id: 'e-9',
        kicker: '09 · Cultural Pandal',
        title: 'Vibrant Tassel Jhumar Celebration Pavilion',
        meta: 'Multi-Hued Drapes · Sacred Stage',
        description:
          'Joyful rainbow ceiling drapery accented with handcrafted floral jhumar domes, crimson carpeted lounge, and bright banquet seating.',
        image: IMAGES.eventRainbowPandal,
        imageClass: 'object-center',
      },
      {
        id: 'e-10',
        kicker: '10 · Boutique Photobooth',
        title: 'Mint Sage & Gold Jaali Welcome Lounge',
        meta: 'Classical Pedestal Urns · Fairy Drapes',
        description:
          'Pastel mint-and-cream pleated backdrop framed with white floral risers, illuminated filigree pedestals, and fluted display urns.',
        image: IMAGES.eventMintJaaliLounge,
        imageClass: 'object-[50%_52%]',
      },
      {
        id: 'e-11',
        kicker: '11 · Evening Lawn Reception',
        title: 'Golden Marquee & Paper Lantern Lawn',
        meta: 'Olive-Sashed Tables · Red Aisle Carpet',
        description:
          'Expansive open-air lawn dressed with floating warm paper lanterns, golden shimmer pavilion drapes, and formal round-table dining.',
        image: IMAGES.eventLanternLawnMarquee,
        imageClass: 'object-center',
      },
      {
        id: 'e-12',
        kicker: '12 · Sacred Ceremony Stage',
        title: 'Floral-Curtained Ganesha Ceremony Hall',
        meta: 'Marigold & Mogra Backdrop · Brass Vessels',
        description:
          'Vertical garlands of orange marigold, white mogra, and crimson rose framing a sacred ceremonial hall with royal stage seating.',
        image: IMAGES.eventGaneshaCeremonyHall,
        imageClass: 'object-center',
      },
      {
        id: 'e-13',
        kicker: '13 · Heritage Ballroom',
        title: 'Ivory Silk & Mural Courtyard Stage',
        meta: 'Brass Urn Row · Yellow & White Florals',
        description:
          'Swagged cream ceiling drapes anchored by warm brass floral urns, yellow chrysanthemum borders, and painted royal baraat murals.',
        image: IMAGES.eventMughalMuralStage,
        imageClass: 'object-center',
      },
      {
        id: 'e-14',
        kicker: '14 · Signature Radhika Entrance',
        title: 'Sage Lattice & Chandelier Entry Tunnel',
        meta: 'Illuminated Passage · Filigree Plinths',
        description:
          'Grand sage-green lattice entrance topped with hanging crystal chandeliers, ivory ceiling drapes, and mirror-work floral pedestals.',
        image: IMAGES.eventRadhikaSageTunnel,
        imageClass: 'object-center',
      },
      {
        id: 'e-15',
        kicker: '15 · Night Gala Lawn',
        title: 'Lantern-Lit Lawn Lounge & Main Stage',
        meta: 'White Lounge Sofas · Floral Backdrop',
        description:
          'Evening outdoor celebration pairing glowing paper lanterns, crisp white lounge seating along the aisle, and an illuminated stage.',
        image: IMAGES.eventLanternStageSoiree,
        imageClass: 'object-center',
      },
      {
        id: 'e-16',
        kicker: '16 · Full Estate Production',
        title: 'Aerial Garden Banquet & Greenery Arch',
        meta: 'Lush Foliage Gate · Perimeter Fairy Lights',
        description:
          'Panoramic estate layout uniting tree-lined banquet lawns, greenery floral entrance arches, and warmly lit dining clusters.',
        image: IMAGES.eventAerialGardenPavilion,
        imageClass: 'object-center',
      },
      {
        id: 'e-17',
        kicker: '17 · Cocktail & Dinner Pavilion',
        title: 'Champagne Shimmer Tent & Olive Seating',
        meta: 'Paper Lanterns · Formal Table Service',
        description:
          'Glowing gold-sequin pavilion canopy floating over crisp olive-sashed round tables and red-and-gold garden carpets.',
        image: IMAGES.eventChampagneCanopyLawn,
        imageClass: 'object-center',
      },
      {
        id: 'e-18',
        kicker: '18 · Courtyard Traditional Decor',
        title: 'Heritage Floral Jhula & Courtyard Pillars',
        meta: 'Mogra Swags · Marigold Column Wraps',
        description:
          'Traditional courtyard wooden swing wrapped in pink rose and jasmine garlands beneath sunlit marigold column wraps.',
        image: IMAGES.eventCourtyardJhula,
        imageClass: 'object-center',
      },
      {
        id: 'e-19',
        kicker: '19 · Autumn Leaf Walkway',
        title: 'Illuminated Maple-Leaf Tunnel Arches',
        meta: 'LED Floral Arches · Teal Velvet Drapes',
        description:
          'Triple LED-lit autumn foliage arches guiding guests along an intricate carpet runner toward a sunlit teal-and-ivory reception stage.',
        image: IMAGES.eventMapleLeafTunnel,
        imageClass: 'object-center',
      },
      {
        id: 'e-20',
        kicker: '20 · Cocktail & Couple Stage',
        title: 'Crisscross Teal Satin & Rose Backdrop',
        meta: 'Gold Carved Chaise · Pink Floral Crown',
        description:
          'Sculpted teal satin crisscross pleating framed by lush pink and white rose crowns behind a gilded curved chaise.',
        image: IMAGES.eventTealRibbonStage,
        imageClass: 'object-center',
      },
      {
        id: 'e-21',
        kicker: '21 · Outdoor Evening Banquet',
        title: 'Teal Satin Gala Stage & Chandelier Tent',
        meta: 'Sequined Pillars · Teal Chair Bows',
        description:
          'Full outdoor seating arena styled with teal-sashed white chairs facing a chandelier-lit sequined stage pavilion.',
        image: IMAGES.eventTealLawnGala,
        imageClass: 'object-center',
      },
      {
        id: 'e-22',
        kicker: '22 · Starlit Lawn Overview',
        title: 'Botanical Arch & Hanging Chandelier Lawn',
        meta: 'Evening Ambient Glow · Formal Seating',
        description:
          'Low-angle twilight view framing outdoor chandeliers, golden shimmer perimeter drapes, and the arched botanical aisle.',
        image: IMAGES.eventAutumnArchGala,
        imageClass: 'object-center',
      },
      {
        id: 'e-23',
        kicker: '23 · Festive Jhula Photo Corner',
        title: 'Bamboo Marigold Swing & Mirror Umbrellas',
        meta: 'Yellow Drapes · Colorful Handcrafted Chimes',
        description:
          'Vibrant bamboo swing upholstered in dense orange marigold garlands against embroidered umbrellas and yellow pleated backdrops.',
        image: IMAGES.eventMarigoldJhulaUmbrellas,
        imageClass: 'object-[50%_55%]',
      },
      {
        id: 'e-24',
        kicker: '24 · Daytime Garden Celebration',
        title: 'Pastel Hydrangea Arch & Lawn Seating',
        meta: 'Blush Drapes · Floral Easel Welcome',
        description:
          'Daylight garden entrance featuring pastel lavender frame, cascading hydrangea clusters, soft pink satin drape, and lawn chairs.',
        image: IMAGES.eventBlushHydrangeaGate,
        imageClass: 'object-[50%_46%]',
      },
      {
        id: 'e-25',
        kicker: '25 · Formal Banquet Hall Stage',
        title: 'Triple-Bay White Daisy & Crest Ballroom Stage',
        meta: 'Pleated White Skirting · Heritage Crest',
        description:
          'Symmetrical indoor banquet hall stage framed with three sheer white floral bays, matching table skirting, and fresh ruscus.',
        image: IMAGES.eventWhiteTripleBayStage,
        imageClass: 'object-center',
      },
      {
        id: 'e-26',
        kicker: '26 · Indoor Conference & Gala Hall',
        title: 'Blush-Ribbon Banquet Seating & Sofa Lounge',
        meta: 'Tufted White Sofas · Crimson Floral Carpet',
        description:
          'Air-conditioned indoor hall arranged with plush white tufted lounge sofas, crisp pink-sashed seating rows, and a patterned ballroom carpet.',
        image: IMAGES.eventPinkRibbonHall,
        imageClass: 'object-center',
      },
      {
        id: 'e-27',
        kicker: '27 · Outdoor Shimmer Stage',
        title: 'Suspended Floral Halo & Champagne Canopy Stage',
        meta: 'Circular Blossom Ring · Shimmer Pillar Drapes',
        description:
          'Open-air lawn celebration stage anchored by a hanging circular rose-and-jasmine floral chandelier over a vibrant floral loveseat backdrop.',
        image: IMAGES.eventHaloFlowerStage,
        imageClass: 'object-center',
      },
      {
        id: 'e-28',
        kicker: '28 · Luxury Reception Lounge',
        title: 'Champagne Sheer Drape & Filigree Stage',
        meta: 'Backlit Plinths · Matching Carved Armchairs',
        description:
          'Symmetric champagne sheer drapery and warm white rose clusters framing illuminated filigree panels and a royal carved seating suite.',
        image: IMAGES.eventChampagneFiligreeStage,
        imageClass: 'object-center',
      },
      {
        id: 'e-29',
        kicker: '29 · Emerald & Gold Gala',
        title: 'Emerald Crisscross Chandelier Stage Pavilion',
        meta: 'Triple Crystal Chandeliers · Sequined Jaali Tables',
        description:
          'Full-width emerald-and-ivory ceiling canopy illuminated by three crystal chandeliers above crisscrossing emerald satin drapes and floral-lit tables.',
        image: IMAGES.eventEmeraldChandelierStage,
        imageClass: 'object-center',
      },
      {
        id: 'e-30',
        kicker: '30 · Celebration Dining Room',
        title: 'Peach Satin Round-Table Banquet Setup',
        meta: 'Pleated Skirting · Coordinated Chair Bows',
        description:
          'Refined indoor dining floor featuring pleated peach round table linens, crisp white chair covers with matching bows, and presentation screen.',
        image: IMAGES.weddingSangeetPeachBanquet,
        imageClass: 'object-center',
      },
    ],
    packages: [
      {
        tier: 'Signature',
        capacity: '80 – 200 Guests',
        tagline: 'Polished spatial styling for private dinners and executive mixers.',
        highlights: [
          'Curated floral photo wall & welcome easel',
          'Gold-accented cocktail tables & centerpieces',
          'Warm perimeter uplighting & soft lounge seating',
          'On-site event stylist & execution crew',
        ],
      },
      {
        tier: 'Royal',
        capacity: '200 – 500 Guests',
        tagline: 'Complete stage, lighting, and dining transformation for milestone galas.',
        featured: true,
        highlights: [
          'Custom stage backdrop with brass & velvet framing',
          'Crystal chandelier cluster rigging & ceiling drapery',
          'Candlelit table centerpieces for every guest table',
          'Dedicated hospitality & timeline coordination desk',
        ],
      },
      {
        tier: 'Imperial',
        capacity: '500 – 1,200+ Guests',
        tagline: 'Flagship multi-zone experiences for large conventions and jubilees.',
        highlights: [
          'Multi-zone experiential pavilions & VIP suite',
          'Full concert-grade sound & truss lighting',
          'Architectural entrance tunnel with live florals',
          'End-to-end production director & 35-member team',
        ],
      },
    ],
  },
  catering: {
    id: 'catering',
    label: 'Catering',
    eyebrow: 'Royal Culinary Heritage · Live Artisanal Counters',
    headline: 'A Royal Feast Crafted by Master Khansamas',
    summary:
      'Pure desi ghee delicacies, slow-simmered Awadhi & North Indian heirlooms, theatrical live chaat streets, and white-gloved silver service.',
    cards: [
      {
        id: 'c-1',
        kicker: '01 · Imperial Presentation',
        title: 'Hammered Brass & Silver Buffet Pavilion',
        meta: 'Pure Vegetarian & Multi-Cuisine · White-Glove',
        description:
          'Illuminated buffet stations dressed in hammered brass chafers, ivory-burgundy drapes, and fresh crimson rose & jasmine garlands.',
        image: IMAGES.buffet,
      },
      {
        id: 'c-2',
        kicker: '02 · Live Culinary Theatre',
        title: 'Old Delhi & Banarasi Live Chaat Street',
        meta: 'Made-to-Order · Copper Tawa & Kulhads',
        description:
          'Theatrical live counters serving crisp Palak Patta Chaat, Banarasi Tamatar Chaat, and hand-churned Dahi Bhalla.',
        image: IMAGES.chaat,
      },
      {
        id: 'c-3',
        kicker: '03 · Royal Hospitality',
        title: 'Copper Handi & Desi Ghee Classics',
        meta: 'Slow-Simmered · Live Halwai Craft',
        description:
          '18-hour Dal Bukhara, Awadhi Dum Biryani, and piping-hot Kesar Jalebi with thick rabri served straight from copper vessels.',
        image: IMAGES.buffet,
        imageClass: 'object-[65%_72%] scale-145',
      },
      {
        id: 'c-4',
        kicker: '04 · Mocktail & Juice Pavilion',
        title: 'Illuminated Gold-Jaali Fresh Juice Bar',
        meta: 'Walkthrough Reel · Lit Tiered Displays',
        description:
          'Custom backlit filigree juice and mocktail counter featuring glowing glass tiers, carved urn accents, and chilled craft beverages.',
        image: IMAGES.buffet,
        video: IMAGES.cateringJuiceBarVideo,
        imageClass: 'object-center',
      },
      {
        id: 'c-5',
        kicker: '05 · Garden Buffet Counter',
        title: 'Outdoor Chilled Dispensers & Chaat Promenade',
        meta: 'Walkthrough Reel · Floral Vase Styling',
        description:
          'Long-span garden buffet counter styled with geometric jaali fascias, floral tabletop vases, and live appetizer & refreshment stations.',
        image: IMAGES.chaat,
        video: IMAGES.cateringCounterLineVideo,
        imageClass: 'object-center',
      },
      {
        id: 'c-6',
        kicker: '06 · Seated Buffet Pavilion',
        title: 'Copper Chafer Line & Velvet Banquet Dining',
        meta: 'Walkthrough Reel · Uniformed Stewards',
        description:
          'Complete outdoor dining setup pairing illuminated copper handi buffet stations with sage velvet round tables and teal-sashed chairs.',
        image: IMAGES.gala,
        video: IMAGES.cateringBuffetDiningVideo,
        imageClass: 'object-center',
      },
    ],
    packages: [
      {
        tier: 'Signature',
        capacity: '150 – 300 Guests',
        tagline: 'Classic North Indian & festive vegetarian menu for family ceremonies.',
        highlights: [
          '3 Welcome Mocktails & Kesar Badam Thandai',
          '4 Starters + 2 Live Chaat counters',
          '6 Royal Main Course dishes + assorted breads',
          '3 Signature Desserts with uniformed stewards',
        ],
      },
      {
        tier: 'Royal',
        capacity: '300 – 750 Guests',
        tagline: 'Most-requested wedding feast with live counters and global cuisines.',
        featured: true,
        highlights: [
          '5 Artisanal Mocktails & seasonal infusions',
          '6 Live Chaat & Global Starters (Tandoori & Oriental)',
          '9 Signature Mains with 18-hour Dal Bukhara',
          '5 Live Desserts + dedicated Jain counter',
        ],
      },
      {
        tier: 'Imperial',
        capacity: '750 – 2,000+ Guests',
        tagline: 'Grand royal banquet with private family tastings and 12+ live stations.',
        highlights: [
          '8 Craft Mocktails & Kashmiri Saffron Kahwa Bar',
          '10+ Live Street Food, Dim Sum & Tandoor Theatres',
          '12+ Regional Mains across Awadhi & Rajasthani',
          '7 Artisanal Desserts, Live Paan & senior maître d’',
        ],
      },
    ],
  },
  celebrations: {
    id: 'celebrations',
    label: 'Celebrations',
    eyebrow: 'Anniversaries · Receptions · Family Milestones',
    headline: 'Intimate Soirées & Golden Jubilee Celebrations',
    summary:
      'Designed around warmth, conversation, and timeless family hospitality—turning anniversaries, engagements, and milestone dinners into cherished evenings.',
    cards: [
      {
        id: 'cel-1',
        kicker: '01 · Candlelit Receptions',
        title: 'Grand Ballroom Dinner Tables',
        meta: 'Candelabra Centerpieces · Floral Runners',
        description:
          'Long and round guest tables styled with warm candlelight, crimson rose arrangements, and polished gold-rimmed tableware.',
        image: IMAGES.gala,
      },
      {
        id: 'cel-2',
        kicker: '02 · Engagement & Roka',
        title: 'Ivory & Crimson Floral Welcome',
        meta: 'Bespoke Entrance · Soft Amber Lighting',
        description:
          'Romantic archway entrances draped in ivory silk and deep red roses to greet guests from the very first step.',
        image: IMAGES.archway,
        imageClass: 'object-[82%_46%] scale-125',
      },
      {
        id: 'cel-3',
        kicker: '03 · Festive Feasts',
        title: 'Live Artisanal Chaat & Mithai Bar',
        meta: 'Pure Desi Ghee · Clay Kulhad Service',
        description:
          'Curated evening spreads with live street delicacies and traditional sweets prepared fresh before your guests.',
        image: IMAGES.chaat,
      },
    ],
    packages: [
      {
        tier: 'Signature',
        capacity: '80 – 180 Guests',
        tagline: 'Warm candlelit decor and curated dining for intimate family evenings.',
        highlights: [
          'Floral entrance welcome & anniversary backdrop',
          'Candlelit centerpiece styling on guest tables',
          'Curated 3-course vegetarian buffet',
          'On-site hospitality & service team',
        ],
      },
      {
        tier: 'Royal',
        capacity: '180 – 400 Guests',
        tagline: 'Complete celebration design for silver/golden jubilees and engagements.',
        featured: true,
        highlights: [
          'Silk-draped archway & velvet seating lounge',
          'Live chaat counter + royal multi-cuisine spread',
          'Brass candelabra dining & warm uplighting',
          'Dedicated celebration coordinator',
        ],
      },
      {
        tier: 'Imperial',
        capacity: '400 – 900+ Guests',
        tagline: 'Grand ballroom reception with live entertainment staging & royal feast.',
        highlights: [
          'Full ballroom chandelier & floral transformation',
          'Custom stage & acoustic dance floor production',
          '10+ live culinary & dessert theatres',
          'Full concierge team for VIP guests',
        ],
      },
    ],
  },
  'more-services': {
    id: 'more-services',
    label: 'More Services',
    eyebrow: 'End-to-End Turnkey Production',
    headline: 'Complete Floral Couture, Lighting & Hospitality',
    summary:
      'Beyond mandaps and menus—our in-house workshops craft custom structures, architectural lighting, bespoke furniture, and venue coordination across Noida & Delhi NCR.',
    cards: [
      {
        id: 'ms-1',
        kicker: '01 · Custom Fabrication',
        title: 'Carved Mandaps & Velvet Arches',
        meta: 'In-House Carpenters · Gold Filigree',
        description:
          'Every arch, pillar, and filigree backdrop is fabricated in our own workshops for flawless structural finish and rapid turnaround.',
        image: IMAGES.sangeet,
      },
      {
        id: 'ms-2',
        kicker: '02 · Live Food Pavilions',
        title: 'Themed Brass & Timber Stalls',
        meta: 'Marigold & Rose Styling · Hygienic Prep',
        description:
          'Architectural food stalls built from carved timber and hammered brass so culinary stations elevate the overall venue aesthetic.',
        image: IMAGES.chaat,
      },
      {
        id: 'ms-3',
        kicker: '03 · Venue Lighting',
        title: 'Chandeliers & Hurricaned Candlelight',
        meta: 'Warm Tungsten · Pin-Spot Focus',
        description:
          'Layered warm chandelier, fairy-light canopy, and glass cylinder candlelight engineered to flatter photography and atmosphere.',
        image: IMAGES.archway,
        imageClass: 'object-[68%_58%] scale-130',
      },
    ],
    packages: [
      {
        tier: 'Signature',
        capacity: 'Custom Add-On',
        tagline: 'Targeted floral, lighting, or live chaat pavilion upgrades for any venue.',
        highlights: [
          'Bespoke floral entrance & photobooth installation',
          'Glass hurricane candle aisle & warm uplighting',
          '2 live themed culinary stalls',
          'Same-day setup & strike crew',
        ],
      },
      {
        tier: 'Royal',
        capacity: 'Turnkey Venue Partner',
        tagline: 'Combined decor fabrication and culinary management under one roof.',
        featured: true,
        highlights: [
          'Unified decor & catering layout planning',
          'In-house custom backdrops, drapery & chandeliers',
          'Full buffet pavilion + live chaat street',
          'Single point of contact from tasting to bidai',
        ],
      },
      {
        tier: 'Imperial',
        capacity: 'Multi-Venue Estate',
        tagline: 'Full-scale estate takeover across multi-day weddings and VIP hospitality.',
        highlights: [
          'Complete estate lighting, sound & tented pavilions',
          'Custom lounge furniture & brass tableware curation',
          'Private chef & halwai brigades across functions',
          '45+ dedicated production & hospitality specialists',
        ],
      },
    ],
  },
};

export const ACHIEVEMENTS_METRICS = [
  { value: '15+', label: 'Years of Experience', detail: 'Continuously family-led since 2010' },
  { value: '500+', label: 'Trusted Families', detail: 'Across Noida, Delhi NCR & destination venues' },
  { value: '120+', label: 'Grand Venues', detail: 'Farmhouses, banquet halls & luxury lawns' },
  { value: '100%', label: 'In-House Craft', detail: 'Dedicated floral architects & master halwais' },
];

export const ACHIEVEMENT_HONORS: ShowcaseCard[] = [
  {
    id: 'ach-1',
    kicker: '01 · Civic & Cultural Honour',
    title: 'Bharat Vikas Parishad, Noida — Memento Felicitation',
    meta: 'Nandi Shala Lokarpan Samaroh, Noida',
    description:
      'Honoured on stage with a commemorative memento for dedicated event production and community service at the Bharat Vikas Parishad Noida inauguration ceremony.',
    image: IMAGES.achievementBharatVikasAward,
    imageClass: 'object-[50%_35%]',
  },
  {
    id: 'ach-2',
    kicker: '02 · Community Recognition',
    title: 'Noida Community Stage Felicitation',
    meta: 'Public Event Recognition, Noida',
    description:
      'Recognised alongside local civic dignitaries with the ceremonial tricolour sash and floral greeting for trusted service across Noida community celebrations.',
    image: IMAGES.achievementCivicFelicitation,
    imageClass: 'object-[50%_18%]',
  },
];
