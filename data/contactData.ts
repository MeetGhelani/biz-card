export interface ContactData {
  name: string;
  firstName: string;
  lastName: string;
  designation: string;
  company: string;
  companyFull: string;
  brand: string;
  brandLine2: string;
  phone: {
    office: string;
    officeTel: string;
    mobile: string;
    mobileTel: string;
  };
  email: string;
  linkedin: {
    label: string;
    url: string;
  };
  website: string;
  address: string;
  wechatId: string;
  whatsapp: string;
  vcfFilename: string;
  avatar: string;
  shareTitle: string;
  shareText: string;
  openGraph: {
    title: string;
    description: string;
    image: string;
  };
}

const contactData: ContactData = {
  name: "ROHAN MEHTA",
  firstName: "Rohan",
  lastName: "Mehta",
  designation: "SENIOR BRAND STRATEGIST",
  company: "AURELIA GEMS PVT. LTD.",
  companyFull: "Aurelia Gems Pvt. Ltd.",
  brand: "AURELIA GEMS",
  brandLine2: "CORPORATION",
  phone: {
    office: "+91 261 240 8800",
    officeTel: "+912612408800",
    mobile: "+91 98250 12345",
    mobileTel: "+919825012345",
  },
  email: "rohan.m@aureliagems.com",
  linkedin: {
    label: "Aurelia Gems",
    url: "https://linkedin.com/company/aureliagems",
  },
  website: "https://aureliagems.com",
  address: "402, Crystal Plaza, Ring Road, Varachha, Surat - 395006, Gujarat - India.",
  wechatId: "rohan_aurelia",
  whatsapp: "https://wa.me/919825012345",
  vcfFilename: "Rohan_Mehta.vcf",
  avatar: "/avatar.jpg",
  shareTitle: "Rohan Mehta – Senior Brand Strategist | Aurelia Gems",
  shareText: "Connect with Rohan Mehta, Senior Brand Strategist at Aurelia Gems Pvt. Ltd.",
  openGraph: {
    title: "Rohan Mehta | Senior Brand Strategist – Aurelia Gems",
    description:
      "Connect with Rohan Mehta, Senior Brand Strategist at Aurelia Gems Pvt. Ltd., Surat. Save contact or reach out directly.",
    image: "/og-image.png",
  },
};

export default contactData;
