"use client";

import React from "react";
import {
  FileCog,
  MapPin,
  Activity,
  ClipboardCheck,
  Briefcase,
} from "lucide-react";
import type { ProjectIconKey } from "../data/experience";

export function ProjectIcon({
  icon,
  className = "w-6 h-6",
}: {
  icon?: ProjectIconKey;
  className?: string;
}) {
  switch (icon) {
    case "file-cog":
      return <FileCog className={className} />;
    case "map-pin":
      return <MapPin className={className} />;
    case "activity":
      return <Activity className={className} />;
    case "clipboard-check":
      return <ClipboardCheck className={className} />;
    default:
      return <Briefcase className={className} />;
  }
}
