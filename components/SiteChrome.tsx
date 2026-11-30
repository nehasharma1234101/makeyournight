'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  PhoneCall,
  MessageCircle,
  Menu,
  X,
  Lock,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import { COMPANIONS, PHONE_NUMBER, WHATSAPP_NUMBER } from '@/data/companions';

declare global {
  interface Window {
    enterSite?: () => void;
    declineEntry?: () => void;
    toggleMobileMenu?: () => void;
    openBookingModal?: (title: string, meta: string) => void;
    closeBookingModal?: () => void;
    submitReservation?: (e: React.FormEvent<HTMLFormElement>) => void;
    setCategoryFilter?: (cat: string) => void;
    setZoneFilter?: (zone: string) => void;
    resetAllFilters?: () => void;
    toggleFaq?: (btn: HTMLElement) => void;
  }
}

interface SiteChromeProps {
  children: React.ReactNode;
  defaultCategory?: string;
  defaultZone?: string;
  defaultOrigin?: string;
  excludeSlug?: string;
  maxItems?: number;
}

export default function SiteChrome({
  children,
  defaultCategory = 'All',
  defaultZone = 'All',
  defaultOrigin = 'All',
  excludeSlug = '',
  maxItems = 0,
}: SiteChromeProps) {
  const [ageVerified, setAgeVerified] = useState<boolean>(true);
  const [ageDeclined, setAgeDeclined] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalTitle, setModalTitle] = useState<string>('VIP Reservation');
  const [modalMeta, setModalMeta] = useState<string>('New Delhi • Instant Confirmation');
  const [toastOpen, setToastOpen] = useState<boolean>(false);

  const [alias, setAlias] = useState('');
  const [contact, setContact] = useState('');
  const [zoneSelect, setZoneSelect] = useState('Aerocity (JW Marriott / Roseate / Andaz)');
  const [duration, setDuration] = useState('2 Hours • Evening / Club Visit');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    try {
      const verified = sessionStorage.getItem('myn_age_verified') === 'true';
      setAgeVerified(verified);
    } catch {
      setAgeVerified(false);
    }
  }, []);

  useEffect(() => {
    let activeCategory = defaultCategory;
    let activeZone = defaultZone;
    const activeOrigin = defaultOrigin;

    const renderCompanions = () => {
      const grid = document.getElementById('companions-grid');
      if (!grid) return;

      let filtered = COMPANIONS.filter((c) => {
        if (excludeSlug && c.slug === excludeSlug) return false;
        const matchCat = activeCategory === 'All' || c.category === activeCategory;
        const matchZone = activeZone === 'All' || c.zone === activeZone;
        const matchOrigin = activeOrigin === 'All' || c.origin === activeOrigin;
        return matchCat && matchZone && matchOrigin;
      });

      if (maxItems > 0) {
        filtered = filtered.slice(0, maxItems);
      }

      const countEl = document.getElementById('profile-count-badge');
      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} Verified Profile${filtered.length === 1 ? '' : 's'}`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full text-center py-12 px-4 rounded-2xl bg-[#0b0a19] border border-white/10">
            <p class="font-serif text-xl text-white mb-2">Live Private Catalogue Available on WhatsApp</p>
            <p class="text-xs sm:text-sm text-slate-400 mb-5">Reset filters or message our 24/7 Delhi concierge for immediate availability in your zone.</p>
            <div class="flex flex-wrap justify-center gap-3">
              <button onclick="window.resetAllFilters && window.resetAllFilters()" class="px-5 py-2.5 rounded-full border border-white/20 text-xs font-semibold uppercase tracking-wider text-white cursor-pointer">Show All 30 Profiles</button>
              <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Make Your Night Delhi, please share live verified companion profiles available right now.')}" target="_blank" rel="noopener noreferrer" class="neon-pill-border inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white">
                <span>WhatsApp Live Desk</span>
              </a>
            </div>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (person) => `
        <article class="companion-card rounded-2xl overflow-hidden flex flex-col justify-between group">
          <div class="relative h-80 sm:h-88 overflow-hidden bg-[#121024]">
            <a href="/escort/${person.slug}" class="block w-full h-full">
              <img
                src="${person.photo}"
                alt="${person.name} - ${person.origin} ${person.categoryLabel} in ${person.areaLabel}"
                loading="lazy"
                class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </a>
            <div class="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
              <span class="min-w-0 truncate h-7 px-3 rounded-full bg-[#090814]/85 backdrop-blur-md border border-pink-400/45 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-pink-200 shadow-md">
                <span class="w-1.5 h-1.5 rounded-full bg-pink-400 shrink-0"></span>
                <span class="truncate">${person.categoryLabel}</span>
              </span>
              <span class="shrink-0 whitespace-nowrap h-7 px-2.5 rounded-full bg-[#090814]/85 backdrop-blur-md border border-cyan-400/35 inline-flex items-center justify-center text-[11px] font-semibold tracking-wide text-cyan-300 tabular-nums shadow-md">
                ${person.age}&nbsp;yrs
              </span>
            </div>
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0e0d1d] via-[#0e0d1d]/90 to-transparent pt-14 pb-3 px-4">
              <div class="flex items-baseline justify-between">
                <a href="/escort/${person.slug}" class="font-serif text-2xl font-semibold text-white hover:text-pink-300 transition-colors">
                  ${person.name}
                </a>
                <span class="text-xs font-semibold text-pink-400">${person.rate}</span>
              </div>
              <p class="text-[11px] text-slate-300 truncate">${person.tagline}</p>
            </div>
          </div>

          <div class="p-4 pt-2 flex flex-col justify-between gap-3 bg-[#0e0d1d]">
            <div class="flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-2.5">
              <span class="inline-flex items-center gap-1 text-slate-300">
                <span class="text-pink-400">●</span> ${person.zone}
              </span>
              <a href="/escort/${person.slug}" class="text-cyan-300 hover:text-white font-medium underline">
                Full Profile →
              </a>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <button onclick="window.openBookingModal && window.openBookingModal('${person.name} (${person.age}) — ${person.origin} ${person.categoryLabel}', '${person.areaLabel} • ${person.rate}')" class="py-2.5 px-2 rounded-xl bg-white/[0.06] hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 border border-pink-500/35 text-[11px] font-semibold uppercase tracking-wider text-white transition-all cursor-pointer">
                Book Now
              </button>
              <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Make Your Night Delhi, I would like to book ' + person.name + ' (' + person.origin + ' ' + person.categoryLabel + ') in ' + person.zone + '.')}" target="_blank" rel="noopener noreferrer" class="py-2.5 px-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-[11px] font-semibold uppercase tracking-wider text-emerald-300 text-center transition-all flex items-center justify-center gap-1">
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </article>
      `
        )
        .join('');
    };

    window.setCategoryFilter = (cat: string) => {
      activeCategory = cat;
      document.querySelectorAll('.cat-pill').forEach((btn) => {
        if (btn.getAttribute('data-cat') === cat) {
          btn.className =
            'cat-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md cursor-pointer';
        } else {
          btn.className =
            'cat-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all bg-white/[0.04] border border-white/10 text-slate-300 hover:border-pink-400/50 cursor-pointer';
        }
      });
      renderCompanions();
    };

    window.setZoneFilter = (zone: string) => {
      activeZone = zone;
      document.querySelectorAll('.zone-pill').forEach((btn) => {
        if (btn.getAttribute('data-zone') === zone) {
          btn.className =
            'zone-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all bg-cyan-500/25 border border-cyan-400 text-cyan-200 cursor-pointer';
        } else {
          btn.className =
            'zone-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all bg-white/[0.04] border border-white/10 text-slate-300 hover:border-cyan-400/50 cursor-pointer';
        }
      });
      renderCompanions();
    };

    window.resetAllFilters = () => {
      window.setCategoryFilter?.('All');
      window.setZoneFilter?.('All');
    };

    window.openBookingModal = (title: string, meta: string) => {
      setModalTitle(title);
      setModalMeta(meta);
      setModalOpen(true);
    };

    window.closeBookingModal = () => {
      setModalOpen(false);
    };

    window.toggleFaq = (btn: HTMLElement) => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      if (content) content.classList.toggle('hidden');
      if (icon) icon.classList.toggle('rotate-180');
    };

    // Sync initial pill state & render grid
    if (activeZone !== 'All') {
      document.querySelectorAll('.zone-pill').forEach((btn) => {
        if (btn.getAttribute('data-zone') === activeZone) {
          btn.className =
            'zone-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all bg-cyan-500/25 border border-cyan-400 text-cyan-200 cursor-pointer';
        } else {
          btn.className =
            'zone-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all bg-white/[0.04] border border-white/10 text-slate-300 hover:border-cyan-400/50 cursor-pointer';
        }
      });
    }
    renderCompanions();
  }, [defaultCategory, defaultZone, defaultOrigin, excludeSlug, maxItems]);

  const handleEnterSite = () => {
    try {
      sessionStorage.setItem('myn_age_verified', 'true');
    } catch {}
    setAgeVerified(true);
  };

  const handleReservationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message =
      `Hello Make Your Night Delhi VIP Desk,%0A` +
      `• Request: ${encodeURIComponent(modalTitle)}%0A` +
      `• Name/Alias: ${encodeURIComponent(alias || 'VIP Guest')}%0A` +
      `• Contact: ${encodeURIComponent(contact)}%0A` +
      `• Delhi NCR Zone: ${encodeURIComponent(zoneSelect)}%0A` +
      `• Duration: ${encodeURIComponent(duration)}%0A` +
      `• Notes: ${encodeURIComponent(notes || 'None')}`;

    setModalOpen(false);
    setToastOpen(true);
    setTimeout(() => setToastOpen(false), 5000);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
    setAlias('');
    setContact('');
    setNotes('');
  };

  return (
    <>

      {/* TOP DIRECT CONCIERGE BAR */}
      <div className="bg-[#05050b] border-b border-white/[0.06] text-[11px] text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>24/7 Verified Delhi NCR Concierge • Zero Advance Payment • 30-Min Hotel Outcall</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${PHONE_NUMBER}`} className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-white font-medium">
              <PhoneCall className="w-3.5 h-3.5 text-pink-400" />
              <span>+91 97110 50878</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Make%20Your%20Night%20Delhi%2C%20I%20would%20like%20to%20view%20available%20profiles.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Live</span>
            </a>
          </div>
        </div>
      </div>

      {/* STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-40 glass-nav border-b border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link
            href="/"
            className="logo-neon-box px-3.5 sm:px-4 py-2 rounded-md inline-flex items-center gap-2 group transition-all hover:border-pink-400"
          >
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase text-slate-100 group-hover:text-white">
              MAKE YOUR NIGHT
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs xl:text-sm font-normal text-slate-300">
            <Link href="/" className="hover:text-pink-300 transition-colors">Escorts in Delhi</Link>
            <Link href="/russian-escorts-in-delhi" className="hover:text-pink-300 transition-colors">Russian Escorts</Link>
            <Link href="/independent-escorts-in-delhi" className="hover:text-pink-300 transition-colors">Independent Escorts</Link>
            <Link href="/celebrity-escorts-in-delhi" className="hover:text-pink-300 transition-colors">Celebrity Escorts</Link>
            <Link href="/call-girls-in-delhi" className="hover:text-pink-300 transition-colors">Call Girls Delhi</Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setModalTitle('VIP Companion Inquiry');
                setModalMeta('New Delhi NCR • +91 97110 50878');
                setModalOpen(true);
              }}
              className="neon-pill-border px-4 sm:px-6 py-2.5 rounded-full text-xs font-semibold tracking-[0.14em] uppercase text-white cursor-pointer"
            >
              BOOK NOW
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#090814] px-6 py-4 space-y-2 text-sm">
            <Link href="/" className="block text-slate-300 hover:text-white py-1.5">Escorts in Delhi</Link>
            <Link href="/russian-escorts-in-delhi" className="block text-slate-300 hover:text-white py-1.5">Russian Escorts</Link>
            <Link href="/independent-escorts-in-delhi" className="block text-slate-300 hover:text-white py-1.5">Independent Escorts</Link>
            <Link href="/celebrity-escorts-in-delhi" className="block text-slate-300 hover:text-white py-1.5">Celebrity Escorts</Link>
            <Link href="/call-girls-in-delhi" className="block text-slate-300 hover:text-white py-1.5">Call Girls Delhi</Link>
            <div className="pt-3 mt-2 border-t border-white/10">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-2">Delhi NCR Location Hubs</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                <Link href="/escorts-in-aerocity" className="hover:text-pink-400">Aerocity Escorts</Link>
                <Link href="/escorts-in-chanakyapuri" className="hover:text-pink-400">Chanakyapuri Escorts</Link>
                <Link href="/escorts-in-connaught-place" className="hover:text-pink-400">Connaught Place</Link>
                <Link href="/escorts-in-south-delhi" className="hover:text-pink-400">South Delhi &amp; GK</Link>
                <Link href="/escorts-in-gurugram" className="hover:text-pink-400">Gurugram &amp; Cyber City</Link>
                <Link href="/escorts-in-noida" className="hover:text-pink-400">Noida &amp; Greater Noida</Link>
                <Link href="/escorts-in-east-delhi-ghaziabad" className="hover:text-pink-400">East Delhi &amp; Ghaziabad</Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      {!ageVerified && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05050b]/95 backdrop-blur-xl">
          <div className="gallery-shell max-w-md w-full rounded-2xl p-8 text-center shadow-2xl">
            <div className="inline-block logo-neon-box px-4 py-1.5 rounded-md mb-5">
              <span className="text-xs tracking-[0.28em] font-semibold uppercase text-purple-200">
                MAKE YOUR NIGHT
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-3">
              Delhi’s Private Nightlife Concierge
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
              This website features exclusive luxury companionship and VIP nightlife experiences in New Delhi &amp; NCR. Please confirm you are at least 18 years of age to enter.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleEnterSite}
                className="neon-pill-border flex-1 py-3 px-5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase text-white cursor-pointer"
              >
                I Am 18+ • Enter
              </button>
              <button
                onClick={() => setAgeDeclined(true)}
                className="py-3 px-5 rounded-full border border-white/15 text-xs sm:text-sm text-slate-400 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
              >
                Exit
              </button>
            </div>
            {ageDeclined && (
              <p className="mt-4 text-xs text-rose-400">
                Access is strictly restricted to adults 18 years and older.
              </p>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer id="contact" className="relative z-10 border-t border-white/10 bg-[#05050b] pt-14 pb-24 sm:pb-12 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <Link href="/" className="inline-block logo-neon-box px-3.5 py-1.5 rounded-md mb-4">
                <span className="text-xs font-medium tracking-[0.26em] uppercase text-white">MAKE YOUR NIGHT</span>
              </Link>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                Delhi’s premier luxury companion &amp; VIP nightlife agency. Delivering verified Russian models, independent companions, and celebrity hostesses across New Delhi &amp; NCR.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Concierge Desk Online Tonight
              </span>
            </div>

            <div>
              <h4 className="font-serif text-base font-semibold text-white mb-4">Companion Categories</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                <li><Link href="/" className="hover:text-pink-400 transition-colors">Escorts in Delhi (Home Hub)</Link></li>
                <li><Link href="/russian-escorts-in-delhi" className="hover:text-pink-400 transition-colors">Russian Escorts in Delhi</Link></li>
                <li><Link href="/independent-escorts-in-delhi" className="hover:text-pink-400 transition-colors">Independent Escorts in Delhi</Link></li>
                <li><Link href="/celebrity-escorts-in-delhi" className="hover:text-pink-400 transition-colors">Celebrity Escorts in Delhi</Link></li>
                <li><Link href="/call-girls-in-delhi" className="hover:text-pink-400 transition-colors">Call Girls in Delhi (24/7 Outcall)</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-base font-semibold text-white mb-4">Delhi NCR Locations</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                <li><Link href="/escorts-in-aerocity" className="hover:text-cyan-300 transition-colors">Escorts in Aerocity &amp; Mahipalpur</Link></li>
                <li><Link href="/escorts-in-chanakyapuri" className="hover:text-cyan-300 transition-colors">Escorts in Chanakyapuri</Link></li>
                <li><Link href="/escorts-in-connaught-place" className="hover:text-cyan-300 transition-colors">Escorts in Connaught Place (CP)</Link></li>
                <li><Link href="/escorts-in-south-delhi" className="hover:text-cyan-300 transition-colors">Escorts in South Delhi &amp; GK</Link></li>
                <li><Link href="/escorts-in-gurugram" className="hover:text-cyan-300 transition-colors">Escorts in Gurugram &amp; Cyber City</Link></li>
                <li><Link href="/escorts-in-noida" className="hover:text-cyan-300 transition-colors">Escorts in Noida &amp; Greater Noida</Link></li>
                <li><Link href="/escorts-in-east-delhi-ghaziabad" className="hover:text-cyan-300 transition-colors">Escorts in East Delhi &amp; Ghaziabad</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-base font-semibold text-white mb-4">24/7 VIP Booking Desk</h4>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                <li>
                  <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-2.5 hover:text-pink-400 transition-colors">
                    <PhoneCall className="w-4 h-4 text-pink-400 shrink-0" />
                    <span>+91 97110 50878 (Direct Call)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Make%20Your%20Night%20Delhi%2C%20I%20would%20like%20to%20book%20a%20VIP%20companion.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-emerald-300 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>+91 97110 50878 (WhatsApp)</span>
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-slate-400">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>vip@makeurnight.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 makeurnight.com — New Delhi, India. Strictly 18+ Adults Only.</p>
            <p>All companionship arrangements are for social &amp; nightlife entertainment between consenting adults.</p>
          </div>
        </div>
      </footer>

      {/* FLOATING MOBILE CALL & WHATSAPP BAR */}
      <div className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:bottom-6 z-40 flex items-center gap-2.5">
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#111022]/95 border border-pink-500/50 text-xs font-semibold uppercase tracking-wider text-white shadow-xl backdrop-blur-md hover:border-pink-400"
        >
          <PhoneCall className="w-4 h-4 text-pink-400" />
          <span>Call Now</span>
        </a>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Make%20Your%20Night%20Delhi%2C%20please%20share%20verified%20profiles%20and%20availability.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-xs font-semibold uppercase tracking-wider text-white shadow-xl hover:opacity-95"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* CONFIDENTIAL RESERVATION MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="gallery-shell w-full max-w-lg rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-pink-400 font-semibold mb-2">
              <Lock className="w-3.5 h-3.5" /> Discreet Concierge Request • +91 97110 50878
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold mb-1">{modalTitle}</h3>
            <p className="text-xs text-cyan-300 mb-6">{modalMeta}</p>

            <form onSubmit={handleReservationSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">Your Name / Alias</label>
                  <input
                    type="text"
                    required
                    value={alias}
                    onChange={(e) => setAlias(e.target.value)}
                    placeholder="e.g., Mr. Kapoor"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07070f] border border-white/15 text-white text-sm focus:outline-none focus:border-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">Your WhatsApp / Phone</label>
                  <input
                    type="tel"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07070f] border border-white/15 text-white text-sm focus:outline-none focus:border-pink-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">Delhi NCR Zone / Hotel</label>
                  <select
                    value={zoneSelect}
                    onChange={(e) => setZoneSelect(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07070f] border border-white/15 text-white text-sm focus:outline-none focus:border-pink-500"
                  >
                    <option>Aerocity (JW Marriott / Roseate / Andaz)</option>
                    <option>Chanakyapuri (Taj Palace / ITC Maurya / Leela)</option>
                    <option>Connaught Place (Shangri-La / The Imperial)</option>
                    <option>South Delhi / Vasant Vihar / GK / Saket</option>
                    <option>Gurugram (Leela Ambience / Oberoi / Cyber City)</option>
                    <option>Noida &amp; Greater Noida (Sector 18 / 62 / Expressway / Gaur City)</option>
                    <option>East Delhi &amp; Ghaziabad (Mayur Vihar / Indirapuram / Vaishali)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">Engagement Duration</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07070f] border border-white/15 text-white text-sm focus:outline-none focus:border-pink-500"
                  >
                    <option>2 Hours • Evening / Club Visit</option>
                    <option>4 Hours • Dinner &amp; Lounge</option>
                    <option>Full Night (Up to 10 Hours)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">Special Preferences (Optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Russian / Independent / Celebrity preference, club table, or time..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#07070f] border border-white/15 text-white text-sm focus:outline-none focus:border-pink-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="submit"
                  className="neon-pill-border py-3.5 px-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-white cursor-pointer"
                >
                  Send via WhatsApp
                </button>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="py-3.5 px-4 rounded-full border border-white/20 hover:border-pink-400 text-xs font-semibold uppercase tracking-[0.14em] text-center text-slate-200 hover:text-white transition-colors"
                >
                  Call +91 97110 50878
                </a>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toastOpen && (
        <div className="fixed top-24 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl gallery-shell border border-pink-500/50 text-white shadow-2xl">
          <div className="w-8 h-8 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Opening WhatsApp Concierge</p>
            <p className="text-xs text-slate-300">Connecting your request directly to +91 97110 50878.</p>
          </div>
        </div>
      )}
    </>
  );
}
