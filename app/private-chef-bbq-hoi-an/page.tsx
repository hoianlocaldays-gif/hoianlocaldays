import type { Metadata } from "next";
import PrivateDining from "./private-dining";
import "./private-dining.css";

const title = "Private Chef & BBQ in Hoi An | Hoi An Local Days";
const description = "Book a private chef at your Hoi An villa. Choose eight BBQ and set dinner menus from $20 per adult, or request a custom lobster and seafood dinner.";
const path = "/private-chef-bbq-hoi-an";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [{ url: "/images/private-dining/bbq-skewers.webp", width: 1882, height: 1366, alt: "Barbecue at a villa in Hoi An" }], type: "website" },
  twitter: { card: "summary_large_image", title, description, images: ["/images/private-dining/bbq-skewers.webp"] },
};
export default function PrivateChefPage() {
  return <PrivateDining />;
}
