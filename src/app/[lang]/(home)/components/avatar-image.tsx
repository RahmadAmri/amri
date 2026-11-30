import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Mark } from "./mark";
import { getProfile } from "@/lib/config";

export function AvatarImage({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const profile = getProfile(locale);

  return (
    <div className="portrait-board">
      <div className="board-orbits" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <span className="crosshair top-left" aria-hidden="true" />
      <span className="crosshair top-right" aria-hidden="true" />
      <span className="crosshair bottom-left" aria-hidden="true" />
      <span className="crosshair bottom-right" aria-hidden="true" />
      <figure className="photo-print">
        <div className="photo-tape" aria-hidden="true" />
        <div className="photo-crop">
          <Image
            src="/assets/amri.png"
            alt={t.portrait}
            fill
            preload
            sizes="(max-width: 600px) 64vw, 330px"
          />
        </div>
        <figcaption>{profile.alternateName}</figcaption>
      </figure>
      <div className="portrait-seal" aria-hidden="true">
        <svg viewBox="0 0 120 120" className="seal-type">
          <defs>
            <path
              id="seal-circle"
              d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0"
            />
          </defs>
          <text textLength="268">
            <textPath href="#seal-circle">
              {`${profile.role.toUpperCase()} · ${profile.role.toUpperCase()} · `}
            </textPath>
          </text>
        </svg>
        <Mark className="seal-mark" />
      </div>
      <div className="board-location">
        <MapPin size={14} />
        {profile.location}
      </div>
    </div>
  );
}
