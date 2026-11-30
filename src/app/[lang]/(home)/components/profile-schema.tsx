import { localePath, type Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { getEducations, getProfile } from "@/lib/config";
import { PERSON_ID, SITE_URL } from "@/lib/site";

const websiteId = new URL("#website", SITE_URL).href;

export function ProfileSchema({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const url = new URL(localePath(locale), SITE_URL);
  const profileSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL.href,
        name: profile.name,
        alternateName: profile.alternateName,
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": new URL("#profile", url).href,
        url: url.href,
        name: messages[locale].profileTitle,
        description: messages[locale].profileDescription,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        mainEntity: {
          "@type": "Person",
          "@id": PERSON_ID,
          name: profile.name,
          alternateName: profile.alternateName,
          url: SITE_URL.href,
          jobTitle: profile.role,
          description: profile.summary,
          homeLocation: { "@type": "Place", name: profile.location },
          image: new URL("/assets/amri.png", SITE_URL).href,
          sameAs: [profile.github, profile.linkedin],
          email: profile.email,
          telephone: profile.phone,
          alumniOf: getEducations(locale).map(({ school }) => ({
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

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
