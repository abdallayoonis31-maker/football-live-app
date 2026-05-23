/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Newspaper, Clock, ArrowRight, X, Calendar } from 'lucide-react';
import { FootballNews } from '../types';

interface NewsSectionProps {
  news: FootballNews[];
  lang: 'en' | 'so';
}

export default function NewsSection({ news, lang }: NewsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<FootballNews | null>(null);

  const t = {
    en: {
      sectionTitle: "Latest Football News",
      sectionSub: "Fresh analysis, updates, and transfer talk from Yoama Football",
      readMore: "Read Full Story",
      close: "Close Story",
      published: "Published",
      author: "Yoama Editorial Team",
    },
    so: {
      sectionTitle: "Wararkii Ugu Dambeeyay",
      sectionSub: "Falanqayn cusub, xog hubaal ah iyo suuqa kala iibsiga ee Yoama Football",
      readMore: "Akhri Qoralka Buuxa",
      close: "Xidh Maqaalka",
      published: "La Daabacay",
      author: "Tifaftirka Yoama Football",
    }
  }[lang];

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2 mb-1.5">
          <Newspaper className="h-5 w-5 text-emerald-400" />
          <h2 className="text-lg md:text-xl font-black tracking-tight text-white uppercase font-sans">
            {t.sectionTitle}
          </h2>
        </div>
        <p className="text-xs md:text-sm text-zinc-400 font-sans">
          {t.sectionSub}
        </p>
      </div>

      {/* Grid of articles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {news.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="flex flex-col bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden shadow hover:border-zinc-800 transition-all flex-1 group"
          >
            {/* Image Banner */}
            <div className="relative h-44 w-full overflow-hidden bg-zinc-900">
              <img
                src={item.image}
                alt={lang === 'en' ? item.titleEn : item.titleSo}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 bg-zinc-900/90 backdrop-blur border border-zinc-800/60 text-emerald-400 text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                {item.category}
              </span>
            </div>

            {/* Typography Content */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-zinc-500 font-mono flex items-center gap-1 mb-2">
                  <Clock className="h-3 w-3" /> {item.readTime} • {item.date}
                </span>
                
                <h3 className="text-sm md:text-base font-bold text-zinc-100 uppercase tracking-tight group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
                  {lang === 'en' ? item.titleEn : item.titleSo}
                </h3>
                
                <p className="mt-2 text-xs text-zinc-400 font-sans line-clamp-3 leading-relaxed">
                  {lang === 'en' ? item.summaryEn : item.summarySo}
                </p>
              </div>

              {/* Action Trigger */}
              <button
                onClick={() => setSelectedArticle(item)}
                className="mt-4 flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer group"
              >
                <span>{t.readMore}</span>
                <ArrowRight className="h-3.5 w-3.5 transform transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL LIGHTBOX OVERLAY FOR FULL ARTICLE DISPLAY */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-zinc-950 border border-zinc-900 max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl relative self-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button top-right */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Banner Image of selected */}
              <div className="h-60 w-full relative bg-zinc-900">
                <img
                  src={selectedArticle.image}
                  alt={lang === 'en' ? selectedArticle.titleEn : selectedArticle.titleSo}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/10"></div>
                
                {/* Overlay Badge */}
                <div className="absolute bottom-4 left-5">
                  <span className="bg-emerald-500 text-zinc-950 text-[10px] font-mono font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">
                    {selectedArticle.category}
                  </span>
                </div>
              </div>

              {/* Story Content Details */}
              <div className="p-6 md:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-500 font-mono">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-zinc-500" /> {selectedArticle.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-zinc-500" /> {selectedArticle.readTime}
                  </span>
                  <span>•</span>
                  <span>{t.author}</span>
                </div>

                <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight leading-tight">
                  {lang === 'en' ? selectedArticle.titleEn : selectedArticle.titleSo}
                </h2>

                <div className="h-px bg-zinc-900 my-4" />

                <p className="text-sm md:text-base leading-relaxed text-zinc-300 font-sans whitespace-pre-line">
                  {lang === 'en' ? selectedArticle.contentEn : selectedArticle.contentSo}
                </p>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="px-5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs font-semibold cursor-pointer transition-all"
                  >
                    {t.close}
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
