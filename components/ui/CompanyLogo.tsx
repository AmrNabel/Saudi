'use client';

import Image from 'next/image';
import { useState } from 'react';

interface CompanyLogoProps {
  src: string;
  alt: string;
}

export default function CompanyLogo({ src, alt }: CompanyLogoProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      style={{ objectFit: 'contain' }}
      sizes='150px'
      onError={() => {
        // Fallback to placeholder if image doesn't exist
        setImgSrc('/images/placeholder.svg');
      }}
    />
  );
}
