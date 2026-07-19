"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { withBasePath } from "@/src/lib/paths";

export type GalleryImage = { src: string; alt: string; caption?: string };

export function LightboxGallery({
  images,
  className = "",
}: {
  images: GalleryImage[];
  className?: string;
}) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((value) => value === null ? null : (value + 1) % images.length);
      if (event.key === "ArrowLeft") setActive((value) => value === null ? null : (value - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, images.length]);

  return (
    <>
      <div className={`lightbox-grid ${className}`}>
        {images.map((image, index) => (
          <button type="button" onClick={() => setActive(index)} key={image.src} aria-label={`放大查看：${image.alt}`}>
            <Image src={withBasePath(image.src)} alt={image.alt} width={1000} height={1200} sizes="(max-width: 768px) 92vw, 44vw" unoptimized />
            {image.caption ? <span>{image.caption}</span> : null}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {active !== null ? (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="图片灯箱"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button className="lightbox-close" type="button" onClick={() => setActive(null)}>关闭 ×</button>
            <motion.figure
              initial={{ scale: 0.94, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image src={withBasePath(images[active].src)} alt={images[active].alt} width={1600} height={1800} unoptimized />
              {images[active].caption ? <figcaption>{images[active].caption}</figcaption> : null}
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
