import type { ContactData } from "@/data/contactData";

export function generateVCard(c: ContactData): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${c.firstName} ${c.lastName}`,
    `N:${c.lastName};${c.firstName};;;`,
    `ORG:${c.companyFull}`,
    `TITLE:${c.designation.replace(/\b\w/g, (l) => l.toUpperCase())}`,
    `TEL;TYPE=WORK,VOICE:${c.phone.officeTel}`,
    `TEL;TYPE=CELL,VOICE:${c.phone.mobileTel}`,
    `EMAIL;TYPE=WORK:${c.email}`,
    `URL:${c.website}`,
    `ADR;TYPE=WORK:;;${c.address};;;;`,
    "END:VCARD",
  ];
  return lines.join("\r\n");
}

export function downloadVCard(c: ContactData): void {
  const vcf = generateVCard(c);
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = c.vcfFilename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export async function saveContact(c: ContactData): Promise<void> {
  const ua = navigator.userAgent;
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);

  if (isIOS) {
    // iOS Safari intercepts text/vcard responses and opens "Add to Contacts" directly.
    window.location.href = "/api/contact.vcf";
    return;
  }

  if (isAndroid) {
    // Web Share API with a File triggers Android's native share sheet.
    // The user taps their Contacts app → it opens the "New Contact" screen directly.
    const vcf = generateVCard(c);
    const file = new File([vcf], c.vcfFilename, { type: "text/vcard" });

    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: `${c.firstName} ${c.lastName}`,
        });
        return;
      } catch {
        // User dismissed the share sheet — do nothing.
        return;
      }
    }

    // Older Android browser without file sharing support — fall back to API route.
    window.location.href = "/api/contact.vcf";
    return;
  }

  // Desktop: blob download.
  downloadVCard(c);
}
