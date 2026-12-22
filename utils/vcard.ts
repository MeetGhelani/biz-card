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

export function buildAndroidIntentURI(c: ContactData, fallbackUrl: string): string {
  const params = new URLSearchParams({
    "S.name": `${c.firstName} ${c.lastName}`,
    "S.phone": c.phone.mobileTel,
    "S.secondary_phone": c.phone.officeTel,
    "S.email": c.email,
    "S.company": c.companyFull,
    "S.job_title": c.designation
      .split(" ")
      .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
      .join(" "),
    "S.postal": c.address,
    "S.notes": `Website: ${c.website}`,
    "S.browser_fallback_url": fallbackUrl,
  });

  const paramStr = Array.from(params.entries())
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join(";");

  return `intent:#Intent;action=android.intent.action.INSERT;type=vnd.android.cursor.dir/contact;${paramStr};end`;
}

export function saveContact(c: ContactData): void {
  const isAndroid = /Android/i.test(navigator.userAgent);

  if (isAndroid) {
    const currentUrl = window.location.href.split("?")[0];
    const fallbackUrl = `${currentUrl}?downloadVcf=true`;
    const intentUri = buildAndroidIntentURI(c, fallbackUrl);

    // Chrome on Android only allows intent:// navigation via anchor click,
    // not window.location.href assignment (blocked as non-gesture navigation).
    const a = document.createElement("a");
    a.href = intentUri;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } else {
    downloadVCard(c);
  }
}
