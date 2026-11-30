import Image, { type ImageProps } from "next/image";
import { Globe2, ScanLine } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import type { Project } from "@/lib/types";

export function ProjectArt({
  project,
  locale,
  loading = "lazy",
  sizes = "(max-width: 660px) 94vw, (max-width: 800px) 45vw, (max-width: 1400px) 30vw, 410px",
}: {
  project: Project;
  locale: Locale;
  loading?: ImageProps["loading"];
  sizes?: string;
}) {
  return (
    <div className={`project-art art-${project.id}`}>
      {project.image && (
        <div className="art-screen">
          <Image
            src={`/assets/${project.image}`}
            alt={messages[locale].preview(project.title)}
            fill
            loading={loading}
            sizes={sizes}
          />
        </div>
      )}
      {project.id === "faotour" && (
        <>
          <div className="passport" aria-hidden="true">
            <Globe2 />
            <b>FaoTour</b>
          </div>
          <ScanLine className="scan-mark" aria-hidden="true" />
        </>
      )}
    </div>
  );
}
