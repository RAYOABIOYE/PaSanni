"use client";

import React, { useState, useMemo } from "react";
import { orikiYoruba, orikiEnglish } from "@/data/orikiData";

interface LexiconEntry {
  term: string;
  literal: string;
  cultural: string;
}

const lexiconData: LexiconEntry[] = [
  {
    term: "Omo Alaaye",
    literal: "Descendant of the King/Lord of Aaye",
    cultural:
      "The primary traditional praise name (Oriki) of the Abioyes, referencing nobility and historical roots.",
  },
  {
    term: "Omo Ise Owo",
    literal: "Children of Industrious Labor",
    cultural:
      "References the family tradition of productive labor in farming, trade, and crafts.",
  },
  {
    term: "Iloko & Arelu",
    literal: "Defender of Iloko",
    cultural:
      "Refers to historical defenders associated with maternal domains and allied settlements.",
  },
  {
    term: "Olofa Mojo & Olalomi",
    literal: "Heritage of the Sovereign of Ofa",
    cultural:
      "Refers to genealogical connections to Ofa, traditional wrestling (Ijakadi), and settlement history.",
  },
  {
    term: "Ijesa & Owa",
    literal: "Allies of the Throne of Ilesa",
    cultural:
      "Historical kinship and cultural ties with the royal seat of the Owa of Ijesaland.",
  },
];

export default function OrikiPage() {
  const [viewMode, setViewMode] = useState<"dual" | "yoruba" | "english">("dual");
  const [fontSize, setFontSize] = useState<number>(1.05);
  const [searchQuery, setSearchQuery] = useState("");
  const [copied, setCopied] = useState(false);

  // Split verses cleanly by double newline
  const yorubaVerses = useMemo(() => {
    return orikiYoruba
      .split("\n\n")
      .map((v) => v.trim())
      .filter((v) => v.length > 0);
  }, []);

  const englishVerses = useMemo(() => {
    return orikiEnglish
      .split("\n\n")
      .map((v) => v.trim())
      .filter((v) => v.length > 0);
  }, []);

  // Filtered verses based on search
  const pairedVerses = useMemo(() => {
    const maxLen = Math.max(yorubaVerses.length, englishVerses.length);
    const pairs = [];
    for (let i = 0; i < maxLen; i++) {
      const y = yorubaVerses[i] || "";
      const e = englishVerses[i] || "";
      pairs.push({ index: i + 1, yoruba: y, english: e });
    }

    if (!searchQuery.trim()) return pairs;

    const q = searchQuery.toLowerCase();
    return pairs.filter(
      (p) =>
        p.yoruba.toLowerCase().includes(q) || p.english.toLowerCase().includes(q)
    );
  }, [yorubaVerses, englishVerses, searchQuery]);

  const handleCopyFull = () => {
    const textToCopy =
      viewMode === "yoruba"
        ? orikiYoruba
        : viewMode === "english"
        ? orikiEnglish
        : `=== ORIKI ABIOYE (YORUBA) ===\n\n${orikiYoruba}\n\n=== ENGLISH TRANSLATION ===\n\n${orikiEnglish}`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="oriki-page">
      {/* 1. HERO BANNER */}
      <section className="oriki-hero-banner">
        <span className="royal-badge">ANCESTRAL PRAISE POETRY</span>
        <h1>Oriki Abioye: Ancestral Praise Poetry</h1>
        <p>
          The traditional oral poetry recounting the lineage, historical
          alliances, and heritage of the Sanni Abioye family.
        </p>
      </section>

      <div className="oriki-container">
        {/* 2. AUDIO & VIDEO MEDIA CONSOLE */}
        <section className="oriki-media-grid">
          {/* VIDEO SHOWCASE */}
          <div className="oriki-video-showcase">
            <div className="oriki-video-header">
              <h3>Oriki Video Recitation</h3>
            </div>
            <div className="oriki-video-wrapper">
              <video controls preload="metadata" poster="/assets/images/olumo.jpg">
                <source src="/assets/Abioye oriki video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* DUAL AUDIO CONSOLE */}
          <div className="oriki-audio-console">
            <div>
              <span className="section-eyebrow">RECORDINGS</span>
              <h3 style={{ fontSize: "1.45rem", marginBottom: "18px" }}>
                Audio Recitations
              </h3>

              {/* Yoruba Audio */}
              <div className="audio-track-card">
                <div className="audio-track-header">
                  <div className="audio-track-title">
                    <div>
                      <h4>Yoruba Chant</h4>
                      <span>Traditional Recitation</span>
                    </div>
                  </div>
                  <div className="audio-visualizer-bar">
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                  </div>
                </div>
                <audio controls className="audio-player-native" preload="metadata">
                  <source src="/assets/Abioye oriki audio.mp3" type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>

              {/* English Audio */}
              <div className="audio-track-card">
                <div className="audio-track-header">
                  <div className="audio-track-title">
                    <div>
                      <h4>English Translation</h4>
                      <span>Spoken Translation</span>
                    </div>
                  </div>
                  <div className="audio-visualizer-bar">
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                  </div>
                </div>
                <audio controls className="audio-player-native" preload="metadata">
                  <source
                    src="/assets/Abioye oriki audio english.mp3"
                    type="audio/mpeg"
                  />
                  Your browser does not support the audio element.
                </audio>
              </div>
            </div>
          </div>
        </section>

        {/* 3. POETRY SUITE */}
        <section className="oriki-reader-suite">
          <div className="oriki-reader-topbar">
            {/* Language Mode Tabs */}
            <div className="oriki-mode-tabs">
              <button
                className={`oriki-tab-btn ${viewMode === "dual" ? "active" : ""}`}
                onClick={() => setViewMode("dual")}
              >
                Dual View
              </button>
              <button
                className={`oriki-tab-btn ${viewMode === "yoruba" ? "active" : ""}`}
                onClick={() => setViewMode("yoruba")}
              >
                Yoruba
              </button>
              <button
                className={`oriki-tab-btn ${viewMode === "english" ? "active" : ""}`}
                onClick={() => setViewMode("english")}
              >
                English
              </button>
            </div>

            {/* Quick Actions & Search */}
            <div className="oriki-reader-actions">
              <input
                type="text"
                placeholder="Search poetry lines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "0.88rem",
                  outline: "none",
                }}
              />

              {/* Font Size Adjusters */}
              <button
                className="btn-reader-action"
                onClick={() => setFontSize((prev) => Math.max(0.9, prev - 0.1))}
                title="Decrease font size"
              >
                A-
              </button>
              <button
                className="btn-reader-action"
                onClick={() => setFontSize((prev) => Math.min(1.4, prev + 0.1))}
                title="Increase font size"
              >
                A+
              </button>

              {/* Copy Full Button */}
              <button className="btn-reader-action" onClick={handleCopyFull}>
                <span>{copied ? "Copied" : "Copy Text"}</span>
              </button>
            </div>
          </div>

          {/* Verses Grid */}
          <div className="oriki-verses-container">
            {pairedVerses.length === 0 ? (
              <p style={{ textAlign: "center", color: "#64748b", padding: "40px" }}>
                No verses found matching &quot;{searchQuery}&quot;. Clear search to view all.
              </p>
            ) : (
              pairedVerses.map((pair) => (
                <div key={pair.index} className="oriki-verse-card">
                  <div className="verse-num">
                    {String(pair.index).padStart(2, "0")}
                  </div>

                  {viewMode === "dual" && (
                    <div className="verse-lines-dual">
                      <div
                        className="verse-yoruba-text"
                        style={{ fontSize: `${fontSize}rem` }}
                      >
                        {pair.yoruba}
                      </div>
                      <div
                        className="verse-english-text"
                        style={{ fontSize: `${fontSize * 0.95}rem` }}
                      >
                        {pair.english}
                      </div>
                    </div>
                  )}

                  {viewMode === "yoruba" && (
                    <div
                      className="verse-yoruba-text"
                      style={{ fontSize: `${fontSize}rem` }}
                    >
                      {pair.yoruba}
                    </div>
                  )}

                  {viewMode === "english" && (
                    <div
                      className="verse-english-text"
                      style={{ fontSize: `${fontSize * 0.95}rem` }}
                    >
                      {pair.english}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        {/* 4. CULTURAL LEXICON & HISTORICAL FOOTNOTES */}
        <section className="oriki-lexicon-box">
          <span className="section-eyebrow">HISTORICAL TERMS</span>
          <h3 style={{ fontSize: "1.6rem" }}>Historical Terms and Meanings</h3>
          <p style={{ color: "#64748b", maxWidth: "800px" }}>
            The Oriki of the Abioyes references traditional titles, historical
            battles, and kinship ties across Yoruba kingdoms.
          </p>

          <div className="oriki-lexicon-grid">
            {lexiconData.map((item, idx) => (
              <div key={idx} className="lexicon-item">
                <div className="lexicon-term">{item.term}</div>
                <div
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "var(--accent-gold)",
                    marginBottom: "6px",
                  }}
                >
                  {item.literal}
                </div>
                <div className="lexicon-def">{item.cultural}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
