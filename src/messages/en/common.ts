import type { Messages } from "..";

type Common = Pick<Messages, "meta" | "nav" | "common" | "header" | "footer" | "notFound" | "contactBanner">;

export const common: Common = {
  meta: {
    description: "Integrated solutions from LEESE, spanning every industry",
  },
  nav: {
    about: "About",
    services: "Services",
    esg: "ESG",
    news: "News",
    contact: "Contact Us",
  },
  common: {
    skipToContent: "Skip to content",
    homeLabel: "LEESE home",
    breadcrumb: "Breadcrumb",
    download: "Download",
  },
  header: {
    mainMenu: "Main menu",
    mobileMenu: "Mobile menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Select language",
  },
  footer: {
    menu: "Footer menu",
    ceo: "CEO",
    businessNumber: "Business Registration No.",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
  },
  notFound: {
    title: "Page not found",
    description: "The page may have moved or been removed.\nPlease check the address and try again.",
    home: "Go home",
    contact: "Contact us",
  },
  contactBanner: {
    title: "Your next success\nstarts with LEESE",
    link: "Start a project",
    tagline: "Your partner for business success",
  },
};
