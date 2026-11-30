"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import { galleryCategories, allGalleryImages } from "@/data/galleryData";
import { CloseIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";

const PAGE_SIZE = 16;

function getThumbUrl(src: string): string {
  if (src.includes("/assets/images/Gallery/thumbs/")) return src;
  return src.replace("/assets/images/Gallery/", "/assets/images/Gallery/thumbs/");
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const currentCategoryPhotos = useMemo(() => {
    if (selectedCategory === "all") return allGalleryImages;
    const cat = galleryCategories.find((c) => c.id === selectedCategory);
    return cat ? cat.images : allGalleryImages;
  }, [selectedCategory]);

  // Reset pagination and close lightbox when category changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
    setActiveImageIndex(null);
  }, [selectedCategory]);

  const visiblePhotos = useMemo(() => {
    return currentCategoryPhotos.slice(0, visibleCount);
  }, [currentCategoryPhotos, visibleCount]);

  const hasMore = visibleCount < currentCategoryPhotos.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, currentCategoryPhotos.length));
  };

  const handleLoadAll = () => {
    setVisibleCount(currentCategoryPhotos.length);
  };

  const handleNext = useCallback(() => {
    setActiveImageIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % currentCategoryPhotos.length;
    });
  }, [currentCategoryPhotos.length]);

  const handlePrev = useCallback(() => {
    setActiveImageIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + currentCategoryPhotos.length) % currentCategoryPhotos.length;
    });
  }, [currentCategoryPhotos.length]);

  const handleClose = useCallback(() => {
    setActiveImageIndex(null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIndex === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImageIndex, handleNext, handlePrev, handleClose]);

  const openPhoto = (src: string) => {
    const idx = currentCategoryPhotos.indexOf(src);
    if (idx !== -1) setActiveImageIndex(idx);
  };

  const currentPhoto =
    activeImageIndex !== null && activeImageIndex < currentCategoryPhotos.length
      ? currentCategoryPhotos[activeImageIndex]
      : null;

  return (
    <div className="gallery-page">
      {/* 1. HERO BANNER */}
      <section className="gallery-hero-banner">
        <span className="royal-badge">PHOTOGRAPH ARCHIVES</span>
        <h1>The Sanni Abioye Family Gallery</h1>
        <p>
          Photographs of family elders, ancestral landmarks, and gatherings from
          the 2024 Family Reunion.
        </p>
      </section>

      <div className="gallery-container">
        {/* 2. CATEGORY FILTER TABS & COUNT BAR */}
        <section className="gallery-category-bar">
          <div className="gallery-tabs-row">
            <button
              className={`gallery-tab-chip ${selectedCategory === "all" ? "active" : ""}`}
              onClick={() => setSelectedCategory("all")}
            >
              All Photographs
            </button>
            <button
              className={`gallery-tab-chip ${selectedCategory === "people" ? "active" : ""}`}
              onClick={() => setSelectedCategory("people")}
            >
              Family Elders and Portraits
            </button>
            <button
              className={`gallery-tab-chip ${selectedCategory === "reunion-day1" ? "active" : ""}`}
              onClick={() => setSelectedCategory("reunion-day1")}
            >
              Family Reunion Day 1
            </button>
            <button
              className={`gallery-tab-chip ${selectedCategory === "reunion-day2" ? "active" : ""}`}
              onClick={() => setSelectedCategory("reunion-day2")}
            >
              Family Reunion Day 2
            </button>
          </div>

          <div className="gallery-count-pill">
            Showing {Math.min(visibleCount, currentCategoryPhotos.length)} of {currentCategoryPhotos.length} Photographs
          </div>
        </section>

        {/* 3. RESPONSIVE GRID (Uses 42KB Web Thumbnails) */}
        <section className="gallery-photos-grid">
          {visiblePhotos.map((originalSrc, idx) => {
            const thumbSrc = getThumbUrl(originalSrc);

            return (
              <div
                key={`${originalSrc}-${idx}`}
                className="gallery-card"
                onClick={() => openPhoto(originalSrc)}
              >
                <Image
                  src={thumbSrc}
                  alt={`Abioye Family Gallery Image ${idx + 1}`}
                  width={400}
                  height={300}
                  loading={idx < 8 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="gallery-card-overlay">
                  <div className="gallery-card-caption">
                    <span>Photograph {idx + 1}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* 4. PROGRESSIVE LOAD MORE CONTROLS */}
        {hasMore && (
          <div className="gallery-pagination-wrapper">
            <div className="gallery-progress-indicator">
              Displaying {visiblePhotos.length} of {currentCategoryPhotos.length} photographs
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
              <button
                className="btn-load-more-gold"
                onClick={handleLoadMore}
              >
                <span>Load More Photographs (+{Math.min(PAGE_SIZE, currentCategoryPhotos.length - visibleCount)})</span>
              </button>
              <button
                className="btn-load-all-glass"
                onClick={handleLoadAll}
              >
                Load All Remaining ({currentCategoryPhotos.length - visibleCount})
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 5. LIGHTBOX MODAL */}
      {currentPhoto && activeImageIndex !== null && (
        <div className="lightbox-overlay" onClick={handleClose}>
          {/* Top Bar */}
          <div className="lightbox-topbar" onClick={(e) => e.stopPropagation()}>
            <span className="lightbox-title">
              PA SANNI ABIOYE FAMILY ARCHIVES
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span style={{ fontSize: "0.88rem", color: "#94a3b8" }}>
                {activeImageIndex + 1} / {currentCategoryPhotos.length}
              </span>
              <button
                onClick={handleClose}
                style={{
                  background: "rgba(255, 255, 255, 0.15)",
                  border: "none",
                  color: "#ffffff",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-label="Close preview"
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          {/* Main Stage: High-Resolution Photo */}
          <div className="lightbox-main-stage" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-nav-arrow prev"
              onClick={handlePrev}
              aria-label="Previous image"
            >
              <ChevronLeftIcon />
            </button>

            <div className="lightbox-img-wrapper">
              <Image
                src={currentPhoto}
                alt={`Active Gallery Preview ${activeImageIndex + 1}`}
                width={1200}
                height={800}
                style={{
                  maxHeight: "72vh",
                  width: "auto",
                  maxWidth: "100%",
                  objectFit: "contain",
                  margin: "0 auto",
                  display: "block",
                }}
                priority
              />
            </div>

            <button
              className="lightbox-nav-arrow next"
              onClick={handleNext}
              aria-label="Next image"
            >
              <ChevronRightIcon />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div className="lightbox-strip" onClick={(e) => e.stopPropagation()}>
            {currentCategoryPhotos.map((origSrc, tIdx) => (
              <div
                key={tIdx}
                className={`lightbox-thumb ${tIdx === activeImageIndex ? "active" : ""}`}
                onClick={() => setActiveImageIndex(tIdx)}
              >
                <Image
                  src={getThumbUrl(origSrc)}
                  alt={`Thumbnail ${tIdx + 1}`}
                  width={60}
                  height={44}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
