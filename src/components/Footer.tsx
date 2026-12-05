
"use client";

import {
  SiInstagram,
  SiYoutube,
  SiFacebook,
} from "react-icons/si";

import Image from "next/image";
import Link from "next/link";

import "./Footer.css";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/srijith_poosarla?utm_source=ig_web_button_share_sheet&rpxt=ZDNlZDc0MzIxNw==",
    icon: SiInstagram,
  },
  {
    name: "YouTube",
    href: "#",
    icon: SiYoutube,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/srijith.srijith.378537/",
    icon: SiFacebook,
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">

        {/* SOCIAL MEDIA AND EMAIL */}
        <nav
          className="footer-links"
          aria-label="Social and contact"
        >
          <Link href="/" className="footer-mark" aria-label="Srijith Poosarla home">
            <Image src="/logo/logo-champagne.png" alt="" width={334} height={360} />
          </Link>

          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                <Icon />
              </a>
            );
          })}

          <a
            className="footer-mail"
            href="mailto:p.srijith2004@gmail.com"
          >
            p.srijith2004@gmail.com
          </a>
        </nav>

        {/* COPYRIGHT */}
        <p className="footer-copy">
          © {new Date().getFullYear()} Srijith Poosarla.
          All rights reserved.
        </p>

      </div>
    </footer>
  );
}
