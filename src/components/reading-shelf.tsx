"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { readingEntries } from "@/src/data/v2";
import { withBasePath } from "@/src/lib/paths";

const filters = ["全部", "心理学", "商业", "成长"];

export function ReadingShelf() {
  const [filter, setFilter] = useState("全部");
  const [active, setActive] = useState<string | null>(readingEntries[0]?.id ?? null);
  const visible = useMemo(
    () => filter === "全部" ? readingEntries : readingEntries.filter((entry) => entry.category === filter),
    [filter],
  );
  const current = readingEntries.find((entry) => entry.id === active) ?? visible[0];

  return (
    <div className="reading-system">
      <div className="reading-filters" aria-label="阅读分类">
        {filters.map((item) => (
          <button className={filter === item ? "is-active" : ""} type="button" onClick={() => setFilter(item)} key={item}>{item}</button>
        ))}
      </div>
      <div className="book-shelf">
        {visible.map((entry, index) => (
          <motion.button
            type="button"
            className={active === entry.id ? "book-spine is-active" : "book-spine"}
            onClick={() => setActive(entry.id)}
            key={entry.id}
            layout
            whileHover={{ y: -12, rotate: index % 2 ? 1.2 : -1.2 }}
          >
            <span>{entry.category}</span>
            <strong>{entry.title}</strong>
            <small>{entry.author}</small>
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {current ? (
          <motion.article
            className="reading-note"
            key={current.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4 }}
          >
            <div className="reading-note-image">
              <Image src={withBasePath(current.image)} alt={`${current.title}相关阅读现场`} width={1000} height={1200} sizes="(max-width: 768px) 90vw, 38vw" unoptimized />
            </div>
            <div>
              <p>{current.category} / {current.period}</p>
              <h2>{current.title}</h2>
              <h3>{current.author}</h3>
              <blockquote>{current.takeaway}</blockquote>
              <p>{current.note}</p>
            </div>
          </motion.article>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
