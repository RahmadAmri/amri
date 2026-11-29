import { EDUCATIONS, PROFILE } from "@/lib/config";
import {
  PERSON_ID,
  PROFILE_DESCRIPTION,
  PROFILE_TITLE,
  SITE_URL,
} from "@/lib/site";

const websiteId = new URL("#website", SITE_URL).href;

const profileSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: SITE_URL.href,
      name: PROFILE.name,
      alternateName: PROFILE.alternateName,
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": new URL("#profile", SITE_URL).href,
      url: SITE_URL.href,
      name: PROFILE_TITLE,
      description: PROFILE_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PROFILE.name,
        alternateName: PROFILE.alternateName,
        url: SITE_URL.href,
        jobTitle: PROFILE.role,
        description: PROFILE.summary,
        homeLocation: { "@type": "Place", name: PROFILE.location },
        image: new URL("/assets/amri.png", SITE_URL).href,
        sameAs: [PROFILE.github, PROFILE.linkedin],
        email: PROFILE.email,
        telephone: PROFILE.phone,
        alumniOf: EDUCATIONS.map(({ school }) => ({
          "@type": "EducationalOrganization",
          name: school,
        })),
        knowsAbout: [
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Node.js",
          "PostgreSQL",
        ],
      },
    },
  ],
};

export function ProfileSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
