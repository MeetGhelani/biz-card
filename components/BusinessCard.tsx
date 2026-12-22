"use client";

import { useEffect, useCallback, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
  Phone,
  MessageSquare,
  Mail,
  Globe,
  MapPin,
  Smartphone,
  Linkedin,
} from "lucide-react";
import contactData from "@/data/contactData";
import { saveContact, downloadVCard } from "@/utils/vcard";

// ── WhatsApp SVG icon ────────────────────────────────────────────────────────
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ── WeChat SVG icon ──────────────────────────────────────────────────────────
const WeChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-7.062-6.122zm-3.74 2.511c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm3.737 0c.536 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.433-.982.969-.982z" />
  </svg>
);

// ── Share SVG icon ───────────────────────────────────────────────────────────
const ShareIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

// ── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#333333] text-white text-sm px-5 py-2.5 rounded-full shadow-lg transition-all duration-300 whitespace-nowrap ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {message}
    </div>
  );
}

// ── VCF param watcher (must be inside Suspense) ──────────────────────────────
function VcfParamWatcher() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (searchParams.get("downloadVcf") === "true") {
      downloadVCard(contactData);
      router.replace("/");
    }
  }, [searchParams, router]);

  return null;
}

// ── Main card ────────────────────────────────────────────────────────────────
export default function BusinessCard() {
  const [toast, setToast] = useState({ visible: false, message: "" });

  const showToast = useCallback((message: string) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2500);
  }, []);

  const handleWeChat = useCallback(() => {
    navigator.clipboard.writeText(contactData.wechatId).then(() => {
      showToast(`WeChat ID "${contactData.wechatId}" copied!`);
    }).catch(() => {
      showToast("Could not copy. WeChat ID: " + contactData.wechatId);
    });
  }, [showToast]);

  const handleShare = useCallback(() => {
    const url = window.location.href;
    if (navigator.share) {
      navigator
        .share({
          title: contactData.shareTitle,
          text: contactData.shareText,
          url,
        })
        .catch(() => {/* user cancelled */});
    } else {
      navigator.clipboard.writeText(url).then(() => {
        showToast("Page URL copied to clipboard!");
      }).catch(() => {
        showToast("Copy failed. URL: " + url);
      });
    }
  }, [showToast]);

  const c = contactData;

  return (
    <>
      <Suspense fallback={null}>
        <VcfParamWatcher />
      </Suspense>

      <div className="min-h-screen bg-[#FDF8EE] flex items-center justify-center py-8 px-4">
        <div className="w-full max-w-[480px] bg-white rounded-2xl shadow-md overflow-hidden">
          {/* ── Header ── */}
          <div className="flex flex-col items-center pt-8 pb-5 px-6 border-b border-gray-100">
            {/* Brand logo + name */}
            <div className="flex items-center gap-3 mb-5">
              {/* Geometric emblem */}
              <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="36" height="36" stroke="#C59B1B" strokeWidth="1.5" rx="2" />
                <line x1="19" y1="1" x2="19" y2="37" stroke="#C59B1B" strokeWidth="1" />
                <line x1="1" y1="19" x2="37" y2="19" stroke="#C59B1B" strokeWidth="1" />
                <line x1="1" y1="1" x2="37" y2="37" stroke="#C59B1B" strokeWidth="0.75" />
                <line x1="37" y1="1" x2="1" y2="37" stroke="#C59B1B" strokeWidth="0.75" />
                <circle cx="19" cy="19" r="5" fill="none" stroke="#333333" strokeWidth="1.5" />
                <circle cx="19" cy="19" r="1.5" fill="#C59B1B" />
              </svg>
              <div>
                <p className="text-xs font-bold tracking-[0.25em] text-[#333333] leading-tight">
                  {c.brand}
                </p>
                <p className="text-[10px] tracking-[0.3em] text-[#C59B1B] leading-tight">
                  {c.brandLine2}
                </p>
              </div>
            </div>

            {/* Avatar */}
            <div className="relative w-[130px] h-[130px] rounded-full border-[3px] border-[#333333] overflow-hidden mb-4 bg-gray-100">
              <Image
                src={c.avatar}
                alt={c.name}
                fill
                className="object-cover"
                priority
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "https://ui-avatars.com/api/?name=Rohan+Mehta&size=130&background=333333&color=C59B1B&bold=true&font-size=0.4";
                }}
              />
            </div>

            {/* Identity */}
            <h1 className="text-xl font-bold tracking-widest text-[#333333] text-center leading-tight">
              {c.name}
            </h1>
            <p className="text-xs tracking-[0.15em] text-[#555555] mt-1 text-center">
              {c.designation}
            </p>
            <p className="text-[11px] tracking-wider text-[#666666] mt-0.5 text-center">
              {c.company}
            </p>
          </div>

          {/* ── Quick Action Buttons ── */}
          <div className="flex justify-center gap-4 py-5 px-4 border-b border-gray-100">
            {/* Phone */}
            <ActionButton href={`tel:${c.phone.mobileTel}`} label="Phone">
              <Phone className="w-5 h-5" />
            </ActionButton>

            {/* WhatsApp */}
            <ActionButton href={c.whatsapp} label="WhatsApp" external>
              <WhatsAppIcon />
            </ActionButton>

            {/* Message */}
            <ActionButton href={`sms:${c.phone.mobileTel}`} label="Message">
              <MessageSquare className="w-5 h-5" />
            </ActionButton>

            {/* Email */}
            <ActionButton href={`mailto:${c.email}`} label="Email">
              <Mail className="w-5 h-5" />
            </ActionButton>

            {/* WeChat */}
            <ActionButton onClick={handleWeChat} label="WeChat">
              <WeChatIcon />
            </ActionButton>

            {/* Share */}
            <ActionButton onClick={handleShare} label="Share">
              <ShareIcon />
            </ActionButton>
          </div>

          {/* ── Contact Info Grid ── */}
          <div className="px-4 py-4 space-y-3">
            {/* Row 1: Office + Mobile */}
            <div className="grid grid-cols-2 gap-3">
              <InfoCard
                icon={<Phone className="w-4 h-4 text-[#C59B1B]" />}
                label="Office"
                value={c.phone.office}
                href={`tel:${c.phone.officeTel}`}
              />
              <InfoCard
                icon={<Smartphone className="w-4 h-4 text-[#C59B1B]" />}
                label="Mobile"
                value={c.phone.mobile}
                href={`tel:${c.phone.mobileTel}`}
              />
            </div>

            {/* Row 2: LinkedIn + Email */}
            <div className="grid grid-cols-2 gap-3">
              <InfoCard
                icon={<Linkedin className="w-4 h-4 text-[#C59B1B]" />}
                label="LinkedIn"
                value={c.linkedin.label}
                href={c.linkedin.url}
                external
              />
              <InfoCard
                icon={<Mail className="w-4 h-4 text-[#C59B1B]" />}
                label="Email"
                value={c.email}
                href={`mailto:${c.email}`}
              />
            </div>

            {/* Row 3: Website (half width left) */}
            <div className="grid grid-cols-2 gap-3">
              <InfoCard
                icon={<Globe className="w-4 h-4 text-[#C59B1B]" />}
                label="Website"
                value={c.website.replace("https://", "")}
                href={c.website}
                external
              />
            </div>

            {/* Row 4: Address (full width) */}
            <InfoCard
              icon={<MapPin className="w-4 h-4 text-[#C59B1B]" />}
              label="Address"
              value={c.address}
              fullWidth
            />
          </div>

          {/* ── Save Contact CTA ── */}
          <div className="px-4 pb-7 pt-1">
            <button
              onClick={() => saveContact(c)}
              className="w-full bg-[#C59B1B] hover:bg-[#B08815] active:bg-[#9A7510] text-white font-semibold tracking-[0.12em] text-sm py-3.5 rounded-lg transition-colors duration-150"
            >
              Save Contact &nbsp;&gt;
            </button>
          </div>
        </div>
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}

// ── Sub-components ───────────────────────────────────────────────────────────

interface ActionButtonProps {
  href?: string;
  onClick?: () => void;
  label: string;
  external?: boolean;
  children: React.ReactNode;
}

function ActionButton({ href, onClick, label, external, children }: ActionButtonProps) {
  const cls =
    "flex flex-col items-center gap-1.5 cursor-pointer select-none group";
  const btn = (
    <div className="w-11 h-11 rounded-full bg-[#C59B1B] hover:bg-[#B08815] active:bg-[#9A7510] flex items-center justify-center text-white transition-colors duration-150 shadow-sm">
      {children}
    </div>
  );

  return href ? (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {btn}
      <span className="text-[10px] text-gray-500 tracking-wide">{label}</span>
    </a>
  ) : (
    <button onClick={onClick} className={cls}>
      {btn}
      <span className="text-[10px] text-gray-500 tracking-wide">{label}</span>
    </button>
  );
}

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  fullWidth?: boolean;
}

function InfoCard({ icon, label, value, href, external, fullWidth }: InfoCardProps) {
  const inner = (
    <div
      className={`border border-[#E5E7EB] rounded-[6px] p-3 flex items-start gap-3 ${
        fullWidth ? "" : "h-full"
      } ${href ? "hover:border-[#C59B1B] transition-colors duration-150" : ""}`}
    >
      <div className="mt-0.5 flex-shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">{label}</p>
        <p className="text-sm text-[#333333] font-medium leading-snug break-words">{value}</p>
      </div>
    </div>
  );

  if (!href) return inner;

  return (
    <a
      href={href}
      className="block"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {inner}
    </a>
  );
}
