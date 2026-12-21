import { FiGithub, FiGlobe, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { SiWhatsapp, SiViber } from "react-icons/si";
import type { InfoCard, SocialLink } from "@/types";

export const CONTACT_INFO = {
  email: "mail@sushankckhatri.com.np",
  phoneDisplay: "+977 9769364562",
  phoneHref: "tel:+9779769364562",
  whatsappNumber: "9779769364562",
  viberHref: "viber://chat?number=%2B9779769364562",
  linkedinUrl: "https://www.linkedin.com/in/sushan-kc-khatri-93948a2b8",
  githubUrl: "https://github.com/lifewithsushan",
  location: "Satdobato, Lalitpur, Nepal",
} as const;

export function buildWhatsAppUrl(text?: string) {
  const base = `https://wa.me/${CONTACT_INFO.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function buildMailtoUrl(subject?: string, body?: string) {
  const parts: string[] = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT_INFO.email}${parts.length ? `?${parts.join("&")}` : ""}`;
}

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: CONTACT_INFO.githubUrl, icon: FiGithub },
  { label: "LinkedIn", href: CONTACT_INFO.linkedinUrl, icon: FiLinkedin },
  { label: "Portfolio", href: "#projects", icon: FiGlobe },
];

export const contactCards: InfoCard[] = [
  {
    label: "Email",
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    icon: FiMail,
  },
  {
    label: "Phone",
    value: CONTACT_INFO.phoneDisplay,
    href: CONTACT_INFO.phoneHref,
    icon: FiPhone,
  },
  {
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: buildWhatsAppUrl("Hi Sushan, I saw your portfolio and would like to connect!"),
    icon: SiWhatsapp,
  },
  {
    label: "Viber",
    value: "Message on Viber",
    href: CONTACT_INFO.viberHref,
    icon: SiViber,
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: CONTACT_INFO.linkedinUrl,
    icon: FiLinkedin,
  },
  {
    label: "GitHub",
    value: "View code on GitHub",
    href: CONTACT_INFO.githubUrl,
    icon: FiGithub,
  },
  {
    label: "Location",
    value: CONTACT_INFO.location,
    icon: FiMapPin,
  },
];
