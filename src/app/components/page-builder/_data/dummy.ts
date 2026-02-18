import type {
  ComponentSectionsHero,
  ComponentSectionsBlock,
  ComponentSectionsCards,
  ComponentSectionsFaq,
  ComponentSectionsEnquiryForm,
  ComponentSectionsRegisterForm,
  ComponentSectionsAgentArchive,
  ComponentSectionsAgentArchiveFilter,
  ComponentSectionsAgentProfile,
  ComponentSectionsAgentRegistration,
  ComponentSectionsModal,
  ComponentSectionsModalEnquiry,
  ComponentSectionsMortgageCalculator,
  ComponentSectionsPropertyArchive,
  ComponentSectionsPropertyArchiveFilter,
  ComponentSectionsPropertyArchiveInternalLinks,
  ComponentSectionsPropertyDetail,
  ComponentSectionsPropertyGallery,
  ComponentSectionsSubUnits,
  ComponentSectionsHtmlContent,
  UploadFile,
} from "@/module/codegen/ms-cms-gql";

// ── Picsum image factory ──────────────────────────────────────────────────────

function img(seed: number, w = 1200, h = 800, alt = ""): UploadFile {
  return {
    __typename: "UploadFile",
    documentId: `img-${seed}`,
    url: `https://picsum.photos/seed/${seed}/${w}/${h}`,
    alternativeText: alt || `Photo ${seed}`,
    name: `photo-${seed}.jpg`,
    caption: null,
    ext: ".jpg",
    mime: "image/jpeg",
    hash: `hash-${seed}`,
    provider: "picsum",
    provider_metadata: null,
    width: w,
    height: h,
    size: 120,
    formats: null,
    focalPoint: null,
    previewUrl: null,
    createdAt: null,
    updatedAt: null,
    publishedAt: null,
    related: null,
  };
}

// ── Reusable dummy parts ──────────────────────────────────────────────────────

const btn = (id: string, label: string, href = "#") => ({
  __typename: "ComponentPartsButtons" as const,
  id,
  label,
  href,
  title: label,
});

const richText = (text: string) => [
  { type: "paragraph", children: [{ type: "text", text }] },
];

// ── Section dummy data ────────────────────────────────────────────────────────

export const dummyHero: Omit<ComponentSectionsHero, "design"> = {
  __typename: "ComponentSectionsHero",
  id: "hero-1",
  title: "Find Your Dream Home in Indonesia",
  subTitle: "Trusted by 2M+ property seekers",
  description: richText(
    "Discover over 12,500 premium properties across 100+ cities. Whether you're buying, selling, or renting — we make it easy.",
  ),
  ctas: [btn("1", "Browse Properties"), btn("2", "Learn More")],
  keyVal: [
    {
      __typename: "ComponentPartsKeyVal",
      id: "kv1",
      key: "Properties",
      value: "12,500+",
      description: null,
    },
    {
      __typename: "ComponentPartsKeyVal",
      id: "kv2",
      key: "Cities",
      value: "100+",
      description: null,
    },
    {
      __typename: "ComponentPartsKeyVal",
      id: "kv3",
      key: "Agents",
      value: "5,000+",
      description: null,
    },
  ],
  media: [img(10, 1600, 900, "Beautiful Indonesian villa with pool")],
  media_connection: null,
};

export const dummyBlock: Omit<ComponentSectionsBlock, "design"> = {
  __typename: "ComponentSectionsBlock",
  id: "block-1",
  title: "Why Choose 99.co Indonesia?",
  subTitle: "The smarter way to find property",
  description: richText(
    "We combine AI-powered search, verified listings, and Indonesia's largest agent network to help you find the perfect property — faster and with more confidence.",
  ),
  ctas: [btn("1", "Discover More")],
  media: [img(20, 1200, 800, "Modern property architecture")],
  media_connection: null,
};

export const dummyCards: Omit<ComponentSectionsCards, "design"> = {
  __typename: "ComponentSectionsCards",
  id: "cards-1",
  title: "Featured Properties",
  subTitle: "Handpicked for you",
  description: richText(
    "Explore our curated selection of premium properties across Indonesia's top locations.",
  ),
  ctas: [btn("1", "View All Properties")],
  cards: [
    {
      __typename: "ComponentPartsCards",
      id: "c1",
      title: "Modern Villa Kemang",
      subTitle: "Jakarta Selatan",
      description:
        "Stunning 4BR villa with private pool, smart home features, and close to international schools.",
      media: [img(30, 800, 600, "Modern Villa Kemang")],
      media_connection: null,
      ctas: [btn("c1b1", "View Details")],
      keyVal: [
        {
          __typename: "ComponentPartsKeyVal",
          id: "c1kv1",
          key: "Price",
          value: "Rp 15.5 M",
          description: null,
        },
        {
          __typename: "ComponentPartsKeyVal",
          id: "c1kv2",
          key: "Size",
          value: "450 m²",
          description: null,
        },
      ],
    },
    {
      __typename: "ComponentPartsCards",
      id: "c2",
      title: "Luxury Apartment SCBD",
      subTitle: "Jakarta Pusat",
      description:
        "Prime 2BR apartment in the heart of Jakarta's financial district with panoramic city views.",
      media: [img(31, 800, 600, "Luxury Apartment SCBD")],
      media_connection: null,
      ctas: [btn("c2b1", "View Details")],
      keyVal: [
        {
          __typename: "ComponentPartsKeyVal",
          id: "c2kv1",
          key: "Price",
          value: "Rp 8.2 M",
          description: null,
        },
        {
          __typename: "ComponentPartsKeyVal",
          id: "c2kv2",
          key: "Size",
          value: "120 m²",
          description: null,
        },
      ],
    },
    {
      __typename: "ComponentPartsCards",
      id: "c3",
      title: "Beachfront Villa Seminyak",
      subTitle: "Bali",
      description:
        "Exclusive 5BR beachfront villa offering direct ocean views and unrivalled Bali lifestyle.",
      media: [img(32, 800, 600, "Beachfront Villa Seminyak")],
      media_connection: null,
      ctas: [btn("c3b1", "View Details")],
      keyVal: [
        {
          __typename: "ComponentPartsKeyVal",
          id: "c3kv1",
          key: "Price",
          value: "Rp 32 M",
          description: null,
        },
        {
          __typename: "ComponentPartsKeyVal",
          id: "c3kv2",
          key: "Size",
          value: "800 m²",
          description: null,
        },
      ],
    },
  ],
  media: [img(33, 1200, 800, "Featured properties banner")],
  media_connection: null,
};

export const dummyFaq: Omit<ComponentSectionsFaq, "design"> = {
  __typename: "ComponentSectionsFaq",
  id: "faq-1",
  title: "Frequently Asked Questions",
  subTitle: "Everything you need to know",
  description: richText(
    "Can't find the answer you're looking for? Our support team is here to help.",
  ),
  questions: [
    {
      __typename: "ComponentPartsKeyVal",
      id: "q1",
      key: "How do I list my property on 99.co?",
      value:
        "Sign up as a seller or agent, complete your profile, and submit your property details through our easy listing form. Our team will verify and publish within 24 hours.",
      description: null,
    },
    {
      __typename: "ComponentPartsKeyVal",
      id: "q2",
      key: "Is it free to search for properties?",
      value:
        "Yes! Browsing and searching properties on 99.co is completely free for buyers and renters. You only pay when you choose premium listing services.",
      description: null,
    },
    {
      __typename: "ComponentPartsKeyVal",
      id: "q3",
      key: "How do I contact an agent?",
      value:
        "Click the 'Contact Agent' button on any listing page to send a message, call, or WhatsApp directly to the agent.",
      description: null,
    },
    {
      __typename: "ComponentPartsKeyVal",
      id: "q4",
      key: "Are the listings verified?",
      value:
        "We verify all listings against land certificates and agent credentials. Verified listings display a blue checkmark badge.",
      description: null,
    },
    {
      __typename: "ComponentPartsKeyVal",
      id: "q5",
      key: "Can I save my favourite properties?",
      value:
        "Yes! Create a free account to save properties, set up alerts, and track price changes on listings you love.",
      description: null,
    },
  ],
};

export const dummyEnquiryForm: Omit<ComponentSectionsEnquiryForm, "design"> = {
  __typename: "ComponentSectionsEnquiryForm",
  id: "enquiry-1",
  title: "Get in Touch",
  subTitle: "We'll respond within 24 hours",
  description: richText(
    "Fill in your details and one of our property consultants will contact you to discuss your requirements.",
  ),
  ctas: [btn("1", "Send Enquiry")],
  media: [img(40, 1200, 800, "Property consultant")],
  media_connection: null,
};

export const dummyRegisterForm: Omit<ComponentSectionsRegisterForm, "design"> =
  {
    __typename: "ComponentSectionsRegisterForm",
    id: "register-1",
    title: "Create Your Account",
    subTitle: "Join 2 million property seekers",
    description: richText(
      "Register for free to save properties, receive personalised recommendations, and connect with verified agents.",
    ),
  };

export const dummyAgentArchive: Omit<ComponentSectionsAgentArchive, "design"> =
  {
    __typename: "ComponentSectionsAgentArchive",
    id: "agent-archive-1",
    title: "Find a Property Agent",
    subTitle: "Indonesia's top agents",
    description: richText(
      "Connect with verified agents specialising in your area and property type.",
    ),
    ctas: [btn("1", "View All Agents")],
    media: [img(50, 1200, 800, "Property agents team")],
    media_connection: null,
    config: null,
    hasSchema: false,
  };

export const dummyAgentArchiveFilter: Omit<
  ComponentSectionsAgentArchiveFilter,
  "design"
> = {
  __typename: "ComponentSectionsAgentArchiveFilter",
  id: "agent-filter-1",
};

export const dummyAgentProfile: Omit<ComponentSectionsAgentProfile, "design"> =
  {
    __typename: "ComponentSectionsAgentProfile",
    id: "agent-profile-1",
  };

export const dummyAgentRegistration: Omit<
  ComponentSectionsAgentRegistration,
  "design"
> = {
  __typename: "ComponentSectionsAgentRegistration",
  id: "agent-reg-1",
  title: "Become a Property Agent",
  subTitle: "Grow your career with 99.co",
  description: richText(
    "Join Indonesia's largest property platform and connect with millions of buyers and renters looking for their perfect home.",
  ),
  ctas: [btn("1", "Apply Now"), btn("2", "Learn More")],
  media: [img(60, 1200, 800, "Agent working with clients")],
  media_connection: null,
};

export const dummyModal: Omit<ComponentSectionsModal, "design"> = {
  __typename: "ComponentSectionsModal",
  id: "modal-1",
  title: "Important Notice",
  subTitle: "Please read carefully",
  description: richText(
    "This property listing has been updated. Please verify the latest details with the agent before proceeding.",
  ),
};

export const dummyModalEnquiry: Omit<ComponentSectionsModalEnquiry, "design"> =
  {
    __typename: "ComponentSectionsModalEnquiry",
    id: "modal-enquiry-1",
    title: "Enquire About This Property",
    subTitle: "Direct line to the agent",
    description: richText(
      "Send your enquiry and the agent will respond within 24 hours. No spam, no middlemen.",
    ),
  };

export const dummyMortgageCalculator: Omit<
  ComponentSectionsMortgageCalculator,
  "design"
> = {
  __typename: "ComponentSectionsMortgageCalculator",
  id: "mortgage-1",
  title: "Mortgage Calculator",
  subTitle: "Plan your property purchase",
  description: richText(
    "Use our interactive calculator to estimate your monthly KPR payments based on property price, down payment, and loan tenure.",
  ),
  media: [img(70, 1200, 800, "Property purchase planning")],
  media_connection: null,
};

export const dummyPropertyArchive: Omit<
  ComponentSectionsPropertyArchive,
  "design"
> = {
  __typename: "ComponentSectionsPropertyArchive",
  id: "prop-archive-1",
  title: "Properties for Sale",
  subTitle: "12,500+ listings across Indonesia",
  description: richText(
    "Browse verified properties from trusted developers and agents nationwide.",
  ),
  media: [img(80, 1200, 800, "Indonesian property landscape")],
  media_connection: null,
  hasSchema: true,
};

export const dummyPropertyArchiveFilter: Omit<
  ComponentSectionsPropertyArchiveFilter,
  "design"
> = {
  __typename: "ComponentSectionsPropertyArchiveFilter",
  id: "prop-filter-1",
  title: "Search Properties",
  subTitle: "Find your perfect match",
  description: richText(
    "Use the filters below to narrow your property search.",
  ),
  media: [img(81, 1200, 800, "Property search")],
  media_connection: null,
};

export const dummyPropertyArchiveInternalLinks: Omit<
  ComponentSectionsPropertyArchiveInternalLinks,
  "design"
> = {
  __typename: "ComponentSectionsPropertyArchiveInternalLinks",
  id: "internal-links-1",
  title: "Browse by Location",
  subTitle: "Popular property searches",
  description: richText(
    "Explore properties in Indonesia's most sought-after areas.",
  ),
  media: [img(82, 1200, 800, "Indonesia map")],
  media_connection: null,
};

export const dummyPropertyDetail: Omit<
  ComponentSectionsPropertyDetail,
  "design"
> = {
  __typename: "ComponentSectionsPropertyDetail",
  id: "prop-detail-1",
};

export const dummyPropertyGallery: Omit<
  ComponentSectionsPropertyGallery,
  "design"
> = {
  __typename: "ComponentSectionsPropertyGallery",
  id: "prop-gallery-1",
  title: "Property Photos",
  subTitle: "8 photos",
  description: richText(
    "Explore every corner of this stunning property through our high-resolution gallery.",
  ),
};

export const dummySubUnits: Omit<ComponentSectionsSubUnits, "design"> = {
  __typename: "ComponentSectionsSubUnits",
  id: "sub-units-1",
  title: "Available Unit Types",
  subTitle: "Residia Tower — Jakarta",
  description: richText(
    "Choose from a range of unit types to suit your lifestyle and budget. All units include fully equipped kitchens and access to premium building facilities.",
  ),
};

export const dummyHtmlContent: ComponentSectionsHtmlContent = {
  __typename: "ComponentSectionsHtmlContent",
  id: "html-1",
  title: "About This Development",
  content: `
    <h2>Residia Tower — Premium Urban Living</h2>
    <p>Located in the heart of Jakarta's CBD, <strong>Residia Tower</strong> redefines urban living with its award-winning architecture and world-class amenities.</p>
    <h3>Key Features</h3>
    <ul>
      <li>42 floors of premium residential apartments</li>
      <li>Infinity pool on the 40th floor with panoramic city views</li>
      <li>24/7 concierge and security services</li>
      <li>Direct access to MRT Sudirman station</li>
    </ul>
    <h3>Investment Potential</h3>
    <p>With rental yields averaging <strong>6–8% per annum</strong> and strong capital appreciation in the area, Residia Tower represents an excellent investment opportunity.</p>
    <blockquote>Winner of the 2024 Indonesian Property Awards — Best High-Rise Development</blockquote>
    <table>
      <thead><tr><th>Unit Type</th><th>Size</th><th>Starting Price</th></tr></thead>
      <tbody>
        <tr><td>Studio</td><td>35 m²</td><td>Rp 800 Jt</td></tr>
        <tr><td>1 Bedroom</td><td>55 m²</td><td>Rp 1.2 M</td></tr>
        <tr><td>2 Bedroom</td><td>85 m²</td><td>Rp 1.8 M</td></tr>
      </tbody>
    </table>
  `,
};
