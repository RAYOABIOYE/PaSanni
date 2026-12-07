import React from "react";
import Image from "next/image";
import { PortraitKind } from "@/lib/genealogy";

interface PortraitFrameProps {
  name: string;
  image: string;
  portraitKind: PortraitKind;
  monogram: string;
  size?: "xs" | "sm" | "md" | "lg" | "progenitor";
  theme?: "dark" | "light";
  priority?: boolean;
}

const SIZE_PX: Record<NonNullable<PortraitFrameProps["size"]>, number> = {
  xs: 44,
  sm: 58,
  md: 84,
  lg: 96,
  progenitor: 122,
};

export default function PortraitFrame({
  name,
  image,
  portraitKind,
  monogram,
  size = "md",
  theme = "light",
  priority = false,
}: PortraitFrameProps) {
  const px = SIZE_PX[size];

  if (portraitKind === "monogram") {
    return (
      <div
        className={`ft-portrait ft-portrait--${size} ft-portrait--${theme} ft-portrait--monogram`}
        aria-label={`${name} — dynasty monogram`}
        role="img"
      >
        <svg
          className="ft-monogram-svg"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="2 3"
            strokeOpacity="0.5"
          />
          <path
            d="M50 4 L52.5 8 L50 12 L47.5 8 Z M50 88 L52.5 92 L50 96 L47.5 92 Z M4 50 L8 47.5 L12 50 L8 52.5 Z M88 50 L92 47.5 L96 50 L92 52.5 Z"
            fill="currentColor"
            fillOpacity="0.55"
          />
        </svg>
        <span className="ft-monogram-letters">{monogram}</span>
      </div>
    );
  }

  return (
    <div
      className={`ft-portrait ft-portrait--${size} ft-portrait--${theme} ft-portrait--${portraitKind}`}
    >
      <div className="ft-portrait-inner">
        <Image
          src={image}
          alt={name}
          width={px}
          height={px}
          priority={priority}
          className={
            portraitKind === "cutout"
              ? "ft-portrait-img ft-portrait-img--cutout"
              : "ft-portrait-img ft-portrait-img--photo"
          }
        />
      </div>
    </div>
  );
}
