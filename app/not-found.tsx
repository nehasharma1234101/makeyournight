import type { Metadata } from 'next';
import Link from 'next/link';
import { PhoneCall, MessageCircle, Compass, Sparkles, ArrowRight, MapPin } from 'lucide-react';
import SiteChrome from '@/components/SiteChrome';
import { PHONE_NUMBER, WHATSAPP_NUMBER } from '@/data/companions';

export const metadata: Metadata = {
  title: '404 — Page Not Found | Make Your Night Delhi NCR',
  description:
    'The page you are looking for may have moved. Browse 30 verified escorts in Delhi NCR across Aerocity, Chanakyapuri, Connaught Place, South Delhi, Gurugram & Noida.',
  robots: {
    index: false,
    follow: true,
  },
};

const QUICK_CATEGORIES = [
  { href: '/russian-escorts-in-delhi', label: 'Russian Escorts in Delhi' },
  { href: '/independent-escorts-in-delhi', label: 'Independent Escorts' },
  { href: '/celebrity-escorts-in-delhi', label: 'Celebrity Escorts' },
  { href: '/call-girls-in-delhi', label: 'Call Girls in Delhi' },
];

const QUICK_ZONES = [
  { href: '/escorts-in-aerocity', label: 'Aerocity & IGI Airport' },
  { href: '/escorts-in-chanakyapuri', label: 'Chanakyapuri' },
  { href: '/escorts-in-connaught-place', label: 'Connaught Place (CP)' },
  { href: '/escorts-in-south-delhi', label: 'South Delhi & GK' },
  { href: '/escorts-in-gurugram', label: 'Gurugram & Cyber City' },
  { href: '/escorts-in-noida', label: 'Noida & Greater Noida' },
  { href: '/escorts-in-east-delhi-ghaziabad', label: 'East Delhi & Ghaziabad' },
];

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="relative overflow-hidden py-16 sm:py-24 border-b border-white/[0.06]">
        {/* Ambient Obsidian & Neon Club Glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1e1136_0%,_#0b0a18_55%,_#07070f_100%)]" />
          <div className="laser-beam-pink absolute -top-12 left-[22%] w-36 sm:w-56 h-[460px]" />
          <div className="laser-beam-cyan absolute -top-12 right-[22%] w-36 sm:w-56 h-[460px]" />
          <div className="bokeh-orb absolute top-24 left-[14%] w-24 h-24 rounded-full bg-pink-500/15 blur-2xl" />
          <div className="bokeh-orb absolute bottom-16 right-[14%] w-28 h-28 rounded-full bg-cyan-400/15 blur-2xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-pink-500/35 text-xs text-pink-200 mb-6">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>Error 404 • Private Concierge Navigation</span>
          </div>

          <div className="font-serif text-7xl sm:text-9xl font-semibold tracking-tight leading-none mb-4 select-none">
            <span className="neon-night-text font-normal">404</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white mb-4">
            This VIP Suite Is Not on the Guest List
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 font-light max-w-2xl mx-auto leading-relaxed mb-8">
            The link you followed may have been updated or moved to our new Delhi NCR directory. Browse all 30 verified companion portfolios below or connect directly with our 24/7 concierge desk.
          </p>

          {/* Primary Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
            <Link
              prefetch
              href="/"
              className="neon-pill-border inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-white"
            >
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span>View All 30 Profiles</span>
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </Link>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hi Make Your Night Delhi, I landed on a broken link and need live verified companion profiles.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-xs sm:text-sm font-semibold uppercase tracking-wider text-emerald-300 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Live Desk</span>
            </a>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-pink-400/50 text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-200 hover:text-white transition-all"
            >
              <PhoneCall className="w-4 h-4 text-pink-400" />
              <span>+91 97110 50878</span>
            </a>
          </div>

          {/* Quick Directory Recovery Card */}
          <div className="gallery-shell rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-left space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-pink-400 font-semibold mb-3">
                Popular Companion Categories
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.href}
                    prefetch
                    href={cat.href}
                    className="px-3.5 py-2 rounded-full bg-white/[0.04] hover:bg-pink-500/20 border border-white/10 hover:border-pink-400/50 text-xs font-medium text-slate-200 hover:text-white transition-all"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-cyan-400 font-semibold mb-3 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Delhi NCR Location Spokes</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_ZONES.map((zone) => (
                  <Link
                    key={zone.href}
                    prefetch
                    href={zone.href}
                    className="px-3.5 py-1.5 rounded-full bg-white/[0.03] hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/45 text-xs text-slate-300 hover:text-white transition-all"
                  >
                    {zone.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
