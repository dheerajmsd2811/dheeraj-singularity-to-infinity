import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DHEERAJ — From Singularity to Infinity",
    short_name: "DHEERAJ",
    description:
      "Immersive cosmic evolution portfolio of Dheeraj Kumar, Web Developer & UI/UX Designer in Bengaluru.",
    start_url: "/",
    display: "standalone",
    background_color: "#020308",
    theme_color: "#020308",
  };
}
