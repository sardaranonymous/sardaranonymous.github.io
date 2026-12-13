export interface Certification {
  title: string;
  issuer: string;
  year: string;
  image: string;
  verify: string;
}

export interface CertificationCategory {
  id: string;
  title: string;
  variant: "primary" | "secondary";
  items: Certification[];
}

export interface CertificationsContent {
  eyebrow: string;
  title: string;
  description: string;
  categories: CertificationCategory[];
}

export const certifications: CertificationsContent = {
  eyebrow: "Certifications",
  title: "Certifications & Professional Training",
  description:
    "Verified training in penetration testing, cybersecurity operations, applied AI, and professional development.",
  categories: [
    {
      id: "core-cybersecurity",
      title: "Core Cybersecurity & Penetration Testing",
      variant: "primary",
      items: [
        {
          title: "Penetration Testing",
          issuer: "NUST (NCSAEL, MCS)",
          year: "2025",
          image: "/assets/certifications/nust.png",
          verify: "https://drive.google.com/file/d/1UIPE3piLEVa4E5-xYSxb19WKzVjiKB8J/view",
        },
        {
          title: "Google Cybersecurity Certified Professional",
          issuer: "Coursera",
          year: "2025",
          image: "/assets/certifications/google.png",
          verify: "https://www.coursera.org/account/accomplishments/verify/WOYLWROZTC0Z?utm_source=mobile&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
        },
        {
          title: "Certified Ethical Hacker (CEH) Training",
          issuer: "Punjab eHunar Program",
          year: "2025",
          image: "/assets/certifications/ceh.png",
          verify: "https://drive.google.com/file/d/1MZVGxxMuLQPfl_gC7jFduJCmHKszX_j1/view",
        },
        {
          title: "Introduction to Cybercrime",
          issuer: "Simplilearn",
          year: "2025",
          image: "/assets/certifications/cybercrime.png",
          verify: "https://drive.google.com/file/d/13uYk80KStnmaKKA0oeyy-Y2q4TCBc5J3/view",
        },
      ],
    },
    {
      id: "ai-cloud-professional-development",
      title: "AI, Cloud & Professional Development",
      variant: "secondary",
      items: [
        {
          title: "Generative AI Fundamentals",
          issuer: "Simplilearn",
          year: "2025",
          image: "/assets/certifications/gen.png",
          verify: "https://drive.google.com/file/d/1-V1tHLbX3wcSeTzTdsav32LRxwTntzdU/view",
        },
        {
          title: "Gemini for Google Workspace",
          issuer: "Simplilearn",
          year: "2025",
          image: "/assets/certifications/gemini.png",
          verify: "https://drive.google.com/file/d/1bNzAsTaYE07qvkkhXErlfFaBs1Wzbzj1/view",
        },
        {
          title: "AI-Powered Advanced Executive Program in Cybersecurity (Webinar)",
          issuer: "Simplilearn",
          year: "2025",
          image: "/assets/certifications/aipower.png",
          verify: "https://drive.google.com/file/d/1Kza2VZ_2UYRLAx0573sunE0jknmpcMN2/view",
        },
        {
          title: "AI Is Here to Assist, Not Replace: Use AI to Boost Your Career (Webinar)",
          issuer: "Simplilearn",
          year: "2025",
          image: "/assets/certifications/assist.png",
          verify: "https://drive.google.com/file/d/1T8nGSm9qsv2QvRPqKTSINHEuURaQAxLz/view",
        },
        {
          title: "Professional Networking for Career Growth",
          issuer: "HP LIFE Global",
          year: "2025",
          image: "/assets/certifications/career.png",
          verify: "https://www.life-global.org/certificate/af533a7a-bb17-455b-8888-be4c108073f6",
        },
        {
          title: "Success Mindset",
          issuer: "HP LIFE Global",
          year: "2025",
          image: "/assets/certifications/success.png",
          verify: "https://www.life-global.org/certificate/b6033ac5-febe-45d6-bfd3-c0aec0636a23",
        },
        {
          title: "Introduction to Cybersecurity Awareness",
          issuer: "HP LIFE Global",
          year: "2026",
          image: "/assets/certifications/awareness.png",
          verify: "https://www.life-global.org/certificate/b6a9870d-5845-4261-af49-f53113ea74a1",
        },
      ],
    },
  ],
};
