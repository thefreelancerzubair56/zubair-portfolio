import Link from "next/link";
import { FaGithub, FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
import { nav } from "../Data/Data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="font-display text-3xl md:text-4xl leading-tight">
              Have any project in your mind?
            </p>
            <p className="font-display text-3xl md:text-4xl text-accent">
              Let&apos;s discuss the project
            </p>
          </div>
          <Link
            href="/contact"
            className="glass-btn text-sm font-semibold tracking-wide px-6 py-3 rounded-full w-fit"
          >
            Start Talking
          </Link>
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted border-t border-line pt-8">
          <ul className="flex gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

         <div className="flex gap-4">
  <a
    href="https://www.instagram.com/zubairjutt._11?igsh=MTU1MGthY3hraXVwZA=="
    target="_blank"
    rel="noopener noreferrer"
    className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
    aria-label="Instagram"
  >
    <FaInstagram size={16} />
  </a>

  <a
    href="#"
    className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
    aria-label="GitHub"
  >
    <FaGithub size={16} />
  </a>

  <a
    href="#"
    className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
    aria-label="Facebook"
  >
    <FaFacebook size={16} />
  </a>
</div>
        </div>

        <p className="text-center text-xs text-muted mt-10">
          © {new Date().getFullYear()} zubair. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
