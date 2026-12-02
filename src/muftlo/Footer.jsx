import rdLogo from "@/assets/rd-logo-transparent.png.asset.json";


import Link from "@/muftlo/next/link";
import {
  Linkedin,
  Instagram,
  Youtube,
  Facebook,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { usePageSection } from "@/muftlo/SiteContent";
import { serviceGroups } from "@/muftlo/services-list";

export default function Footer() {
  const { content: contact } = usePageSection("global", "contact");
  const { content: brand } = usePageSection("global", "brand");
  return (
    <footer className="bg-brand-navy text-gray-300 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-gray-700 pb-10">
        <div className="-mt-3">
          <div className="flex items-center gap-2 mb-2">
            <img src={brand.logo || rdLogo.url} alt={brand.brandName} className="h-14 w-auto" />
            <h1 className="text-xl font-bold leading-tight text-white">{brand.brandName}</h1>
          </div>

          <h2 className="text-lg font-semibold text-blue-400 mb-2">Reach Us</h2>

          <div className="space-y-3 text-sm">
            <div>
              <h3 className="font-semibold text-white mb-1">OFFICE:</h3>
              <p className="flex items-start gap-2">
                {contact.address}
              </p>
              {contact.addressTwo && <p className="mt-2">{contact.addressTwo}</p>}
            </div>

            <div>
              <h3 className="font-semibold text-white mb-1">
                CONTACT DETAILS:
              </h3>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <a href={`mailto:${contact.email}`} className="hover:text-blue-400">{contact.email}</a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400" /> <a href={`tel:${String(contact.phone).replace(/[^+\d]/g, "")}`} className="hover:text-blue-400">{contact.phone}</a>
              </p>
            </div>
          </div>
        </div>

        {serviceGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-lg font-semibold text-white mb-3">{group.title}</h2>
            <ul className="space-y-2 text-sm">
              {group.items.map((item) => <li key={item}><Link href="/services" className="hover:text-blue-400 transition">{item}</Link></li>)}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Quick Links</h2>
          <ul className="space-y-2 text-sm mb-4">
            <li>
              <Link href="/about" className="hover:text-blue-400 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-blue-400 transition">
                Blogs
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-blue-400 transition">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-400 transition">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-blue-400 transition">
                Services
              </Link>
            </li>
          </ul>

          <div className="flex gap-4 mt-4">
            <Link
              href={contact.instagram}
              aria-label="Instagram"
              className="hover:text-blue-400 transition"
            >
              <Instagram size={20} />
            </Link>
            <Link
              href={contact.linkedin}
              aria-label="LinkedIn"
              className="hover:text-blue-400 transition"
            >
              <Linkedin size={20} />
            </Link>
            <Link
              href={contact.facebook}
              aria-label="Facebook"
              className="hover:text-blue-400 transition"
            >
              <Facebook size={20} />
            </Link>
            <Link
              href={contact.youtube}
              aria-label="YouTube"
              className="hover:text-blue-400 transition"
            >
              <Youtube size={20} />
            </Link>
            {contact.x && <a href={contact.x} target="_blank" rel="noopener noreferrer" aria-label="X" className="hover:text-blue-400 transition"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>}
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 mt-8">
        <div className="flex gap-6 mb-3 md:mb-0">
          <Link href="#" className="hover:text-blue-400 transition">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-blue-400 transition">
            Company Policy
          </Link>
          <Link href="#" className="hover:text-blue-400 transition">
            Terms & Conditions
          </Link>
        </div>

        <p className="text-gray-500">
          © {new Date().getFullYear()} R&D Software Solutions Digital Marketing Agency. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
}
