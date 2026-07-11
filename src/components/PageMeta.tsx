import React from "react";
import { Helmet } from "react-helmet-async";
import { ASSETS } from "../types";

interface PageMetaProps {
  title: string;
  description: string;
  canonical: string;
}

const OG_IMAGE = ASSETS.OG_IMAGE;
const SITE_NAME = "Mikk";

export default function PageMeta({ title, description, canonical }: PageMetaProps) {
  return (
    <Helmet>
      {/* Core */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Mikk — two expressive 3D avatars having a real conversation" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
    </Helmet>
  );
}
