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

export function saveContact(c: ContactData): void {
  const isAndroid = /Android/i.test(navigator.userAgent);

  if (isAndroid) {
    // Android Chrome: navigate to the API route that serves the VCF with
    // Content-Disposition: inline — this triggers the OS "Open with" chooser
    // which shows the Contacts app, instead of a file download dialog.
    // intent:// URIs are blocked by Chrome 90+ from JavaScript.
    window.location.href = "/api/contact.vcf";
  } else {
    downloadVCard(c);
  }
}
