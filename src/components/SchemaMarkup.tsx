'use client';

import React from 'react';

export const SchemaMarkup: React.FC = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Gavran Heritage Poultry",
    "image": "https://gavran-heritage.web.app/images/hero_farm.png",
    "@id": "https://gavran-heritage.web.app",
    "url": "https://gavran-heritage.web.app",
    "telephone": "+919420272066",
    "email": "gavranheritage@gmail.com",
    "priceRange": "₹380 - ₹500",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Panbari (Utarpada), Post Talai",
      "addressLocality": "Dhadgaon",
      "addressRegion": "Maharashtra",
      "postalCode": "425414",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 21.73784,
      "longitude": 74.12275
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "06:00",
      "closes": "21:00"
    },
    "sameAs": [
      "https://wa.me/919420272066"
    ],
    "founders": [
      {
        "@type": "Person",
        "name": "Naresh Gulabsing Vasave",
        "jobTitle": "Founder & Chief Executive Officer (CEO)"
      },
      {
        "@type": "Person",
        "name": "Tushar Gulabsing Vasave",
        "jobTitle": "Secretary & Chief Operating Officer (COO)"
      }
    ],
    "description": "Premium supplier of 100% genuine free-range native Gavrani poultry from Panbari, Dhadgaon, Nandurbar, Maharashtra."
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};
