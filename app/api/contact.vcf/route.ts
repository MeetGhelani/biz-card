import { NextResponse } from "next/server";
import contactData from "@/data/contactData";
import { generateVCard } from "@/utils/vcard";

export async function GET() {
  const vcf = generateVCard(contactData);

  return new NextResponse(vcf, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      // "inline" tells Android Chrome to open it with an app (Contacts),
      // rather than saving it as a file download.
      "Content-Disposition": `inline; filename="${contactData.vcfFilename}"`,
      "Cache-Control": "no-store",
    },
  });
}
