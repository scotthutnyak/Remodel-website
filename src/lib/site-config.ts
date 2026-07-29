export const siteConfig = {
  name: "House of Granite LLC",
  shortName: "House of Granite",
  tagline: "Countertops, Kitchens & Baths Done Right",
  description:
    "House of Granite LLC provides granite, quartz, and quartzite countertops, full kitchen and bathroom remodeling, cabinets, and backsplash installation for homeowners, contractors, and builders.",
  // TODO: replace with real business details once provided
  phone: "(555) 555-5555",
  phoneHref: "tel:+15555555555",
  email: "info@houseofgranite.com",
  // Where form-submission notifications actually get sent. Until a domain is
  // verified in Resend, sandbox sending only works to the account owner's own
  // address — set this to the business's real inbox once that's done.
  notificationEmail: "scotthutnyak@gmail.com",
  address: {
    street: "123 Main St",
    city: "Your City",
    state: "ST",
    zip: "00000",
  },
  hours: "Mon–Fri, 8am–5pm",
  social: {
    facebook: "",
    instagram: "",
    houzz: "",
  },
  serviceAreas: ["Your City", "Nearby Town"],
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Countertops", href: "/countertops" },
  { label: "Kitchen Remodeling", href: "/kitchen-remodeling" },
  { label: "Bathroom Remodeling", href: "/bathroom-remodeling" },
  { label: "Cabinets", href: "/cabinets" },
  { label: "Gallery", href: "/gallery" },
  { label: "Kitchen Designer", href: "/kitchen-designer" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = [
  {
    heading: "Services",
    links: [
      { label: "Countertops", href: "/countertops" },
      { label: "Kitchen Remodeling", href: "/kitchen-remodeling" },
      { label: "Bathroom Remodeling", href: "/bathroom-remodeling" },
      { label: "Cabinets", href: "/cabinets" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Process", href: "/process" },
      { label: "Project Gallery", href: "/gallery" },
      { label: "Reviews", href: "/reviews" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "For Professionals",
    links: [
      { label: "Contractors & Builders", href: "/contractors" },
      { label: "Service Areas", href: "/service-areas" },
      { label: "Financing", href: "/financing" },
    ],
  },
  {
    heading: "Get Started",
    links: [
      { label: "Request an Estimate", href: "/estimate" },
      { label: "Kitchen Designer", href: "/kitchen-designer" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
] as const;
