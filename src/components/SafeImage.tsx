'use client';

import Image, { ImageProps } from 'next/image';
import { useState, useEffect } from 'react';
import { FALLBACK_IMAGE } from '@/data/products';

type SafeImageProps = Omit<ImageProps, 'src'> & {
  src: string;
};

export function SafeImage({ src, alt, ...props }: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setFailed(false);
  }, [src]);

  return (
    <Image
      {...props}
      src={failed ? FALLBACK_IMAGE : imgSrc}
      alt={alt}
      unoptimized={failed || props.unoptimized}
      onError={() => {
        if (!failed) {
          setFailed(true);
          setImgSrc(FALLBACK_IMAGE);
        }
      }}
    />
  );
}
