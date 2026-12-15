/**
 * KraftLand and Beyond Ltd. — Structured CMS-Ready Content & Catalog Store
 * -------------------------------------------------------------------------
 * Replace or hydrate window.KRAFTLAND_CMS from your headless CMS / API without
 * rebuilding the frontend. All sample catalog items, proposed story concepts,
 * and editable campaign/event templates are explicitly flagged so they remain
 * distinct from verified live inventory and published records.
 */
window.KRAFTLAND_CMS = {
  brand: {
    name: 'KraftLand and Beyond Ltd.',
    shortName: 'KRAFTLAND AND BEYOND LTD.',
    philosophy:
      'Every piece tells a story. Every purchase supports a culture. Every connection takes Rwanda beyond boundaries.',
    mission:
      'To celebrate and promote Rwandan and African cultural heritage by connecting authentic craftsmanship, meaningful products, and creative experiences with people around the world.',
    vision:
      'To become a recognized international brand representing the richness, beauty, and creativity of Rwandan culture.',
    location: 'Kigali, Rwanda',
    phones: [
      { display: '+250 788 302 297', wa: '250788302297' },
      { display: '+250 791 430 070', wa: '250791430070' },
    ],
    emailPlaceholder: 'official-email@pending-supply.rw',
    instagramHandle: '@kraftlandandbeyond',
    instagramUrl: 'https://www.instagram.com/',
  },

  home: {
    intro: {
      eyebrow: 'Brand Introduction',
      headline: 'More Than Objects. Stories, Culture and Identity.',
      body: 'At KraftLand and Beyond, we believe that culture is something to be experienced, shared, and celebrated. Through authentic cultural products, meaningful gifts, and creative experiences, we bring the richness of Rwanda closer to the world.',
      image: 'assets/collection-artifacts.jpg',
      imageAlt: 'Traditional Rwandan woven Agaseke cultural pieces arranged in warm gallery lighting',
    },
    exploreCards: [
      {
        index: '01',
        title: 'Discover Our Collections',
        description:
          'Explore cultural objects, clothing, sculptures, souvenirs, and decorative pieces inspired by Rwandan heritage.',
        image: 'assets/collection-artifacts.jpg',
        href: '#shop',
        linkLabel: 'Explore Shop',
      },
      {
        index: '02',
        title: 'Meet the Artisans',
        description:
          'Discover the talented hands and communities behind the products.',
        image: 'assets/artisan-craft.jpg',
        href: '#stories',
        linkLabel: 'Read Stories',
      },
      {
        index: '03',
        title: 'Experience Our Culture',
        description:
          'Explore our cultural activities, exhibitions, campaigns, and events.',
        image: 'assets/cultural-events.jpg',
        href: '#events',
        linkLabel: 'View Events',
      },
      {
        index: '04',
        title: 'Create Something Special',
        description:
          'Discover our corporate, wedding, event, souvenir, and décor services.',
        image: 'assets/collection-gifts.jpg',
        href: '#services',
        linkLabel: 'Explore Services',
      },
    ],
    featuredStory: {
      eyebrow: 'Featured Artisan Story',
      sectionHeadline: 'Behind Every Piece, There Is a Story.',
      editorialHeadline: 'The Art of Keeping Heritage Alive.',
      body: 'Across Rwanda, traditional craftsmanship continues to tell stories of identity, creativity, and belonging. Behind every handmade object are skills, traditions, and people whose work deserves to be celebrated.',
      image: 'assets/artisan-craft.jpg',
      imageAlt: 'Artisan hands weaving natural fibers in golden light',
      storyId: 'story-01',
    },
    impact: {
      eyebrow: 'Local Artisan Impact',
      headline: 'Every Purchase Makes a Difference.',
      body: 'At KraftLand, supporting local artisans is part of who we are. Every purchase contributes to a journey that values craftsmanship, celebrates creativity, and helps bring Rwandan cultural heritage to a wider audience.',
    },
    finalCta: {
      headline: 'Discover Rwanda. Take Home a Story.',
      body: 'Find something meaningful, explore our stories, or let us create something special for you.',
    },
  },

  shopCategories: [
    'All',
    'Cultural Artifacts',
    'Sculptures and Art',
    'Clothing and Accessories',
    'Souvenirs and Gifts',
    'Home Décor',
    'Corporate Gifts',
  ],

  /* Sample CMS catalog entries — prices remain null ("Price on request") until supplied */
  products: [
    {
      id: 'prod-agaseke-artifact',
      name: 'Woven Agaseke Heritage Vessel',
      category: 'Cultural Artifacts',
      price: null,
      currency: 'RWF',
      shortDescription:
        'Hand-woven traditional Rwandan basketry celebrating unity, craftsmanship, and ancestral geometric motifs.',
      fullDescription:
        'A signature cultural artifact woven using natural sisal and traditional Rwandan coil techniques. Designed as a meaningful centerpiece or ceremonial keepsake.',
      material: 'Natural sisal fibers & organic dyes',
      dimensions: 'Available upon inquiry (custom sizes)',
      culturalHistory:
        'Agaseke basketry holds deep symbolic significance in Rwandan heritage as an emblem of peace, hospitality, and shared prosperity.',
      storyBehindPiece:
        'Rooted in generations of Rwandan weaving mastery, each spiral is shaped patiently by hand. The distinctive pointed lid and geometric patterning represent continuity, dignity, and cultural pride passed from community to community.',
      image: 'assets/collection-artifacts.jpg',
      gallery: ['assets/collection-artifacts.jpg', 'assets/artisan-craft.jpg'],
      featuredOnHome: true,
      relatedStoryId: 'story-02',
      isSampleEntry: true,
    },
    {
      id: 'prod-imigongo-sculpture',
      name: 'Imigongo Relief & Sculptural Study',
      category: 'Sculptures and Art',
      price: null,
      currency: 'RWF',
      shortDescription:
        'Contemporary sculptural and Imigongo-inspired geometric relief celebrating Rwandan artistic expression.',
      fullDescription:
        'Hand-formed sculptural objects and geometric wall reliefs inspired by Rwanda’s historic Imigongo decorative tradition, curated for collectors and gallery interiors.',
      material: 'Carved indigenous wood, natural mineral pigments & relief media',
      dimensions: 'Dimensions documented per individual piece',
      culturalHistory:
        'Imigongo geometric relief art originated in eastern Rwanda and remains one of the country’s most recognizable visual signatures.',
      storyBehindPiece:
        'Every ridge and diamond motif dialogues with Rwanda’s architectural and artistic past—translating bold rhythm and symmetry into contemporary collectible forms.',
      image: 'assets/collection-sculptures.jpg',
      gallery: ['assets/collection-sculptures.jpg', 'assets/cultural-events.jpg'],
      featuredOnHome: true,
      relatedStoryId: 'story-04',
      isSampleEntry: true,
    },
    {
      id: 'prod-rwanda-apparel',
      name: 'Made in Rwanda Heritage Apparel',
      category: 'Clothing and Accessories',
      price: null,
      currency: 'RWF',
      shortDescription:
        'Tailored contemporary clothing and woven accessories finished with refined Rwandan-inspired trim.',
      fullDescription:
        'Thoughtfully constructed garments and cultural accessories crafted in Rwanda, pairing breathable natural textiles with subtle geometric detailing.',
      material: 'Breathable cotton-linen blends & traditional woven trim',
      dimensions: 'Tailored sizing available on request',
      culturalHistory:
        'Contemporary Made-in-Rwanda fashion bridges everyday elegance with unmistakable cultural identity.',
      storyBehindPiece:
        'Designed for discerning local and international wearers, every stitch highlights local tailoring skill and pride in wearing Rwanda’s creative story.',
      image: 'assets/collection-clothing.jpg',
      gallery: ['assets/collection-clothing.jpg', 'assets/artisan-craft.jpg'],
      featuredOnHome: true,
      relatedStoryId: 'story-01',
      isSampleEntry: true,
    },
    {
      id: 'prod-keepsake-souvenir',
      name: 'Kigali Keepsake Gift Edition',
      category: 'Souvenirs and Gifts',
      price: null,
      currency: 'RWF',
      shortDescription:
        'Distinctive Rwandan cultural keepsake curated for travelers, diplomats, weddings, and meaningful gifting.',
      fullDescription:
        'An elevated souvenir presentation combining handcrafted cultural accents with refined gift packaging ready to travel beyond Rwanda’s borders.',
      material: 'Handwoven natural fibers, carved wood & presentation box',
      dimensions: 'Travel-ready presentation format',
      culturalHistory:
        'Created for visitors and hosts wishing to carry or gift an authentic reflection of Rwanda’s warmth and craftsmanship.',
      storyBehindPiece:
        'More than a souvenir, each curated keepsake serves as a lasting ambassador of Rwandan artistry in homes and offices worldwide.',
      image: 'assets/collection-gifts.jpg',
      gallery: ['assets/collection-gifts.jpg', 'assets/collection-artifacts.jpg'],
      featuredOnHome: true,
      relatedStoryId: 'story-03',
      isSampleEntry: true,
    },
    {
      id: 'prod-home-decor',
      name: 'Rwandan-Inspired Interior Statement Piece',
      category: 'Home Décor',
      price: null,
      currency: 'RWF',
      shortDescription:
        'African-inspired decorative accents bringing warmth, texture, and cultural character into refined interiors.',
      fullDescription:
        'Curated decorative bowls, wall pieces, and sculptural vessels crafted to anchor living rooms, hospitality suites, and architectural spaces.',
      material: 'Natural sisal, hardwood & handcrafted ceramic/mineral finishes',
      dimensions: 'Curated per interior specification',
      culturalHistory:
        'Rwandan interior craft celebrates harmony between natural materials, tactile warmth, and disciplined geometric balance.',
      storyBehindPiece:
        'Placed in a home or studio, these pieces bring quiet architectural presence while keeping traditional handcraft living in everyday spaces.',
      image: 'assets/collection-sculptures.jpg',
      gallery: ['assets/collection-sculptures.jpg', 'assets/collection-artifacts.jpg'],
      featuredOnHome: true,
      relatedStoryId: 'story-05',
      isSampleEntry: true,
    },
    {
      id: 'prod-corporate-gift-suite',
      name: 'Executive Corporate Gifting Suite',
      category: 'Corporate Gifts',
      price: null,
      currency: 'RWF',
      shortDescription:
        'Bespoke corporate gift boxes and institutional souvenirs tailored for delegations, conferences, and partners.',
      fullDescription:
        'Customizable cultural gift sets curated for institutions, embassies, corporate milestones, and international conferences hosted in Kigali and beyond.',
      material: 'Curated Rwandan craft objects in custom presentation packaging',
      dimensions: 'Configurable per institutional order volume',
      culturalHistory:
        'Diplomatic and corporate gifting in Rwanda honors guests with authentic handwork reflecting the nation’s hospitality and excellence.',
      storyBehindPiece:
        'Every corporate suite connects institutional milestones directly with the communities and artisans preserving Rwanda’s creative heritage.',
      image: 'assets/collection-gifts.jpg',
      gallery: ['assets/collection-gifts.jpg', 'assets/cultural-events.jpg'],
      featuredOnHome: false,
      relatedStoryId: 'story-05',
      isSampleEntry: true,
    },
  ],

  storyCategories: [
    {
      id: 'All',
      label: 'All Stories',
      description: 'Explore every editorial concept across artisans, communities, and craft heritage.',
    },
    {
      id: 'Artisan Stories',
      label: 'Artisan Stories',
      description: 'Feature individual artisans, their backgrounds, skills, experiences, and creative journeys.',
    },
    {
      id: 'Our Communities',
      label: 'Our Communities',
      description: 'Showcase the communities behind traditional crafts, their traditions, and creative contributions.',
    },
    {
      id: 'Cultural Heritage',
      label: 'Cultural Heritage',
      description: 'Explore Rwandan traditions, traditional objects, cultural practices, and artistic expressions.',
    },
    {
      id: 'Behind the Craft',
      label: 'Behind the Craft',
      description: 'Show how products are made—materials, techniques, and craftsmanship processes.',
    },
    {
      id: 'People and Inspiration',
      label: 'People and Inspiration',
      description: 'Feature individuals, cultural enthusiasts, and collectors preserving cultural heritage.',
    },
  ],

  /* Proposed Editorial Topics — explicitly flagged as sample demonstration layouts */
  stories: [
    {
      id: 'story-01',
      number: 'STORY 01',
      title: 'The Hands Behind the Heritage',
      category: 'Artisan Stories',
      publicationStatus: 'Sample Editorial Layout (Proposed Topic)',
      date: 'Editable Publication Date',
      author: 'KraftLand Editorial Team (Draft)',
      excerpt:
        'Explore the skills and creativity of Rwandan artisans and the importance of preserving traditional craftsmanship.',
      paragraphs: [
        'Across Rwanda, traditional craftsmanship lives in practiced hands—shaped by patience, discipline, and an unbroken dialogue between maker and material.',
        'Rather than viewing heritage as something frozen in the past, KraftLand and Beyond celebrates artisans as skilled creators, cultural custodians, and vital contributors to contemporary life.',
        'This sample editorial template is prepared for KraftLand’s verified artisan profiles, documentary photography, and field interviews.',
      ],
      image: 'assets/artisan-craft.jpg',
      relatedProductIds: ['prod-agaseke-artifact', 'prod-rwanda-apparel'],
      isSampleLayout: true,
    },
    {
      id: 'story-02',
      number: 'STORY 02',
      title: 'More Than a Basket',
      category: 'Behind the Craft',
      publicationStatus: 'Sample Editorial Layout (Proposed Topic)',
      date: 'Editable Publication Date',
      author: 'KraftLand Editorial Team (Draft)',
      excerpt:
        'Discover the cultural identity, artistic expression, and craftsmanship behind traditional Rwandan basket weaving.',
      paragraphs: [
        'Every woven vessel begins long before the first coil is formed—with harvested natural fibers, carefully prepared botanical tones, and patterns carrying meaning.',
        'Traditional Rwandan basketry unites architectural precision with cultural symbolism, turning everyday utility into enduring art.',
        'Once published, visitors reading this story can seamlessly explore corresponding woven artifacts in the KraftLand Shop.',
      ],
      image: 'assets/collection-artifacts.jpg',
      relatedProductIds: ['prod-agaseke-artifact', 'prod-home-decor'],
      isSampleLayout: true,
    },
    {
      id: 'story-03',
      number: 'STORY 03',
      title: 'A Heritage Passed Through Generations',
      category: 'Cultural Heritage',
      publicationStatus: 'Sample Editorial Layout (Proposed Topic)',
      date: 'Editable Publication Date',
      author: 'KraftLand Editorial Team (Draft)',
      excerpt:
        'Explore how traditional knowledge, skills, and cultural practices continue to connect generations.',
      paragraphs: [
        'Knowledge of form, proportion, and storytelling moves from elders to younger makers through shared practice rather than textbooks alone.',
        'Each generation brings renewed sensitivity while honoring the integrity of Rwandan cultural values and visual language.',
        'This layout supports documentary photo essays, short craft videos, and links to heritage keepsakes.',
      ],
      image: 'assets/collection-gifts.jpg',
      relatedProductIds: ['prod-keepsake-souvenir', 'prod-agaseke-artifact'],
      isSampleLayout: true,
    },
    {
      id: 'story-04',
      number: 'STORY 04',
      title: 'The Art of Rwandan Identity',
      category: 'People and Inspiration',
      publicationStatus: 'Sample Editorial Layout (Proposed Topic)',
      date: 'Editable Publication Date',
      author: 'KraftLand Editorial Team (Draft)',
      excerpt:
        'Discover the artistic expressions, symbols, patterns, and objects that represent Rwandan culture.',
      paragraphs: [
        'From geometric Imigongo relief rhythms to sculpted timber silhouettes, Rwandan design speaks with unmistakable clarity and poise.',
        'Collectors, interior architects, and cultural enthusiasts around the world increasingly seek pieces anchored in authentic regional identity.',
        'Prepared as a magazine feature ready for verified collector interviews and exhibition photography.',
      ],
      image: 'assets/collection-sculptures.jpg',
      relatedProductIds: ['prod-imigongo-sculpture', 'prod-home-decor'],
      isSampleLayout: true,
    },
    {
      id: 'story-05',
      number: 'STORY 05',
      title: 'The Communities Behind the Craft',
      category: 'Our Communities',
      publicationStatus: 'Sample Editorial Layout (Proposed Topic)',
      date: 'Editable Publication Date',
      author: 'KraftLand Editorial Team (Draft)',
      excerpt:
        'Explore the role of local communities in preserving traditional craftsmanship and sharing cultural knowledge.',
      paragraphs: [
        'Behind every object is a collective ecosystem of workshops, cooperative makers, and regional traditions supporting creative livelihoods.',
        'By connecting authentic Rwandan products with global audiences, KraftLand helps sustain dignified craft economies without diluting cultural authenticity.',
        'Designed for future community spotlights, cooperative profiles, and direct collection links.',
      ],
      image: 'assets/cultural-events.jpg',
      relatedProductIds: ['prod-corporate-gift-suite', 'prod-home-decor'],
      isSampleLayout: true,
    },
  ],

  eventCategories: [
    'All',
    'Cultural Exhibitions',
    'Artisan Showcases',
    'Trade Fairs and Expos',
    'Seasonal Campaigns',
    'Special Promotions',
    'Corporate and Cultural Events',
  ],

  featuredCampaign: {
    id: 'campaign-christmas',
    title: 'Christmas, Wrapped in Rwanda.',
    category: 'Seasonal Campaigns',
    description:
      'This festive season, discover gifts that carry more than beauty. Celebrate the spirit of Rwanda through meaningful cultural pieces, distinctive souvenirs, and thoughtful gifts inspired by our heritage.',
    datesLabel: 'Editable Campaign Dates (Not Permanently Active — Configure per Season)',
    status: 'Editable Campaign Template',
    bannerImage: 'assets/collection-gifts.jpg',
    featuredProductIds: ['prod-keepsake-souvenir', 'prod-agaseke-artifact', 'prod-corporate-gift-suite'],
  },

  events: [
    {
      id: 'evt-exhibition',
      title: 'KraftLand Cultural Exhibition Showcase',
      category: 'Cultural Exhibitions',
      date: 'Date Configurable (Upcoming Slot)',
      time: 'Schedule Configurable',
      venue: 'Kigali, Rwanda (Venue Configurable)',
      description:
        'Curated gallery showcase highlighting Rwandan sculptures, woven artifacts, Imigongo-inspired reliefs, and contemporary cultural pieces.',
      image: 'assets/cultural-events.jpg',
      status: 'upcoming',
      isTemplate: true,
    },
    {
      id: 'evt-artisan-showcase',
      title: 'Artisan Craftsmanship Live Showcase',
      category: 'Artisan Showcases',
      date: 'Date Configurable (Upcoming Slot)',
      time: 'Schedule Configurable',
      venue: 'Kigali, Rwanda (Venue Configurable)',
      description:
        'An intimate cultural gathering celebrating traditional weaving, carving techniques, and the stories behind Rwandan handcraft.',
      image: 'assets/artisan-craft.jpg',
      status: 'upcoming',
      isTemplate: true,
    },
    {
      id: 'evt-trade-expo',
      title: 'International Heritage & Craft Expo Slot',
      category: 'Trade Fairs and Expos',
      date: 'Date Configurable (Upcoming Slot)',
      time: 'Schedule Configurable',
      venue: 'Venue Configurable',
      description:
        'Presenting Made-in-Rwanda cultural collections, corporate gifting solutions, and decorative accents to local and international guests.',
      image: 'assets/collection-sculptures.jpg',
      status: 'upcoming',
      isTemplate: true,
    },
    {
      id: 'evt-past-gallery-01',
      title: 'Cultural Artifacts & Textile Presentation',
      category: 'Corporate and Cultural Events',
      date: 'Archive Template Slot',
      time: 'Past Highlight',
      venue: 'Kigali, Rwanda',
      description:
        'Archive slot designed for showcasing photographs and video recaps from previous exhibitions, fairs, and brand showcases.',
      image: 'assets/collection-clothing.jpg',
      status: 'past',
      isTemplate: true,
    },
    {
      id: 'evt-past-gallery-02',
      title: 'Seasonal Gifting & Décor Highlight',
      category: 'Special Promotions',
      date: 'Archive Template Slot',
      time: 'Past Highlight',
      venue: 'Kigali, Rwanda',
      description:
        'Visual highlight template ready to archive seasonal campaigns, product launches, and cultural celebrations.',
      image: 'assets/collection-artifacts.jpg',
      status: 'past',
      isTemplate: true,
    },
  ],

  services: [
    {
      number: '01.',
      title: 'Cultural Services',
      dropdownValue: 'Cultural Services',
      description:
        'Bringing Rwandan heritage closer to people through cultural products, meaningful objects, and experiences that celebrate our identity.',
    },
    {
      number: '02.',
      title: 'Corporate Solutions',
      dropdownValue: 'Corporate Solutions',
      description:
        'Distinctive corporate gifts, customized souvenirs, and thoughtful gifting solutions for companies, institutions, and organizations.',
    },
    {
      number: '03.',
      title: 'Souvenir Services',
      dropdownValue: 'Souvenirs',
      description:
        'Meaningful keepsakes and unique Rwandan gifts for tourists, diplomats, visitors, and anyone looking to take home a piece of Rwanda.',
    },
    {
      number: '04.',
      title: 'Weddings and Celebrations',
      dropdownValue: 'Weddings',
      description:
        'Thoughtfully selected wedding gifts, cultural-inspired items, and distinctive solutions that make special occasions more memorable.',
    },
    {
      number: '05.',
      title: 'Events and Experiences',
      dropdownValue: 'Events',
      description:
        'Creative cultural arrangements, product showcases, and tailored solutions for events, exhibitions, and special gatherings.',
    },
    {
      number: '06.',
      title: 'Décor Solutions',
      dropdownValue: 'Décor',
      description:
        'Distinctive African-inspired decorative pieces that bring culture, character, and elegance into homes, offices, and event spaces.',
    },
  ],

  socialGallery: [
    { image: 'assets/collection-artifacts.jpg', caption: 'Woven Agaseke heritage craft' },
    { image: 'assets/collection-sculptures.jpg', caption: 'Imigongo relief & sculptural studies' },
    { image: 'assets/artisan-craft.jpg', caption: 'Hands keeping Rwandan heritage alive' },
    { image: 'assets/collection-clothing.jpg', caption: 'Made in Rwanda contemporary textiles' },
    { image: 'assets/collection-gifts.jpg', caption: 'Curated cultural gifting suites' },
    { image: 'assets/cultural-events.jpg', caption: 'Cultural showcases in Kigali' },
  ],
};
