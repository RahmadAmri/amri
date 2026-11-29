import Image from "next/image";
import { Globe2, ScanLine } from "lucide-react";
import type { Project } from "@/lib/types";

function Globe() {
  return (
    <svg
      className="wire-globe"
      viewBox="0 0 220 220"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <circle cx="110" cy="110" r="96" />
      {[24, 50, 75].map((radius) => (
        <ellipse key={radius} cx="110" cy="110" rx={radius} ry="96" />
      ))}
      <path d="M110 14v192M14 110h192" />
      {[-61, -33, 33, 61].map((offset) => {
        const radius = Math.sqrt(96 ** 2 - offset ** 2);
        return (
          <path
            key={offset}
            d={`M${110 - radius} ${110 + offset} Q110 ${110 + offset * 1.48} ${110 + radius} ${110 + offset}`}
          />
        );
      })}
    </svg>
  );
}

export function ProjectArt({ project }: { project: Project }) {
  return (
    <div aria-hidden="true" className={`project-art art-${project.id}`}>
      {project.id === "padeltix" && (
        <>
          <div className="court">
            <i />
            <b />
          </div>
          <span className="paddle-ball" />
          <span className="sport-word">
            Padeltix<span>.</span>
          </span>
        </>
      )}
      {project.id === "hebronstar" && (
        <>
          <Globe />
          <span className="consult-word">Hebronstar</span>
        </>
      )}
      {project.id === "faotour" && (
        <>
          <div className="passport">
            <Globe2 />
            <b>FaoTour</b>
          </div>
          <ScanLine className="scan-mark" />
        </>
      )}
      {project.image && (
        <div className="art-screen">
          <Image
            src={`/assets/${project.image}`}
            alt=""
            fill
            sizes="(max-width: 640px) 90vw, 400px"
          />
        </div>
      )}
    </div>
  );
}
