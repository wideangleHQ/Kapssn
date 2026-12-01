export const siteConfig = {
  name: "KAPSSN",
  title: "KAPSSN — Educational Products & Institutional Procurement",
  description:
    "KAPSSN helps educational institutions discover and source educational products, hardware, and institutional solutions through a consolidated network. Established in Odisha, 2019.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    website: "www.kapssn.com",
    email: "sales@kapssn.com",
    phone: "955 634 4705",
    address:
      "DCB 722, 7th Floor, DLF Cybercity, Chandaka Industrial Estate, Patia, Bhubaneswar, Odisha – 751024, India",
  },
  established: 2019,
} as const;
