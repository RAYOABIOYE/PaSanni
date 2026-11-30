"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

interface LandmarkSlide {
  title: string;
  tag: string;
  desc: string;
  image: string;
}

const landmarkSlides: LandmarkSlide[] = [
  {
    tag: "HISTORICAL LANDMARK",
    title: "Olumo Rock, Abeokuta",
    desc: "The landmark under which the Egba people found refuge, security, and settlement.",
    image: "/assets/images/olumo.jpg",
  },
  {
    tag: "ROYAL SEAT",
    title: "Aafin Alake of Egbaland",
    desc: "The historic palace and administrative center of traditional Egba governance.",
    image: "/assets/images/aafin.jpeg",
  },
  {
    tag: "FAMILY RESIDENCE",
    title: "Onagboro Family House",
    desc: "The historic Sanni Abioye Family House within the Ija Ofa and Gbagura section of Abeokuta.",
    image: "/assets/images/family house.jpg",
  },
  {
    tag: "EGBA SETTLEMENT",
    title: "Egba Territory",
    desc: "Known for early education, the first newspaper in Nigeria (Iwe Irohin), and the Egba Anthem.",
    image: "/assets/images/egba.jpeg",
  },
];

export default function HomePage() {
  const [headline, setHeadline] = useState("");
  const [isReadMore, setIsReadMore] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const fullText = "Welcome to the Sanni Abioye Family Website";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setHeadline(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % landmarkSlides.length);
    }, 6000);

    return () => clearInterval(slideTimer);
  }, []);

  const currentLandmark = landmarkSlides[activeSlide];

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="hero-wrapper">
        <Image
          src="/assets/images/olumo.jpg"
          alt="Olumo Rock Abeokuta"
          fill
          priority
          className="hero-background-image"
        />
        <div className="hero-gradient-overlay" />

        <div className="hero-inner">
          <div className="royal-badge">
            <span>FAMILY HISTORY AND HERITAGE SINCE 1856</span>
          </div>

          <h1 className="hero-title">
            {headline}
            <span className="typewriter-cursor" style={{ opacity: 0.8, color: "var(--accent-gold)" }}>
              |
            </span>
          </h1>

          <p className="hero-subtitle">
            Traced from the Ajigbayin Family of Oke-Iremo, Ile-Ife to Abeokuta,
            spanning five generations across Nigeria and the global diaspora.
          </p>

          <div className="hero-cta-group">
            <a href="#family-progenitor" className="btn-primary-gold">
              <span>View Family Tree</span>
            </a>
            <Link href="/about" className="btn-secondary-glass">
              <span>Read Family History</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. STATS RIBBON */}
      <section className="hero-stats-ribbon">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number gold">1856</div>
            <div className="stat-label">Birth of Pa Sanni</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">16</div>
            <div className="stat-label">Primary Branches</div>
          </div>
          <div className="stat-item">
            <div className="stat-number gold">5+</div>
            <div className="stat-label">Generations</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100+</div>
            <div className="stat-label">Years of History</div>
          </div>
        </div>
      </section>

      {/* 3. NARRATIVE SECTION */}
      <section className="narrative-section">
        <div className="narrative-grid">
          <div className="story-column">
            <span className="section-eyebrow">ORIGIN AND BACKGROUND</span>
            <h2 className="section-heading">
              The Abioye Family: <br />
              <span className="gold-gradient-text">Lineage and Background</span>
            </h2>

            <p className="story-lead">
              The Sanni Abioye Family is an extended Yoruba family originating
              from the Gbagura section of Abeokuta, Ogun State, Nigeria. As a
              Yoruba family, its ancestral roots trace back to Ile-Ife, the
              foundational center of the Yoruba people.
            </p>

            <div className="story-quote-card">
              <p>
                &ldquo;Omo Alaaye &mdash; a family characterized by community
                service, trade, education, and mutual progress.&rdquo;
              </p>
            </div>

            {isReadMore && (
              <div className="expandable-story-content">
                <p>
                  The Aroyewun family of the Ajigbayin Compound, Oke-Iremo, Ile-Ife
                  in present-day Osun State was the original home of Pa Odunola
                  Aroyewun, who migrated as a young boy and subsequently gave
                  birth to Sanni Abioye, the progenitor of our family.
                </p>
                <p>
                  Since the birth of Sanni Abioye in 1856, over five generations
                  comprising his direct children, grandchildren, great-grandchildren,
                  and subsequent descendants have lived across Nigeria and the
                  wider diaspora.
                </p>
                <p>
                  The Sanni Abioye Family House situated at Onagboro within the Ija
                  Ofa axis of Gbagura remains the central physical home and symbol
                  of family unity.
                </p>
                <p>
                  Historically, agriculture, particularly cocoa farming, was the
                  primary vocation of the early generations. Trading activities
                  in Northern cities such as Jos, Kano, and Sokoto also led family
                  members to become bilingual in Yoruba and Hausa.
                </p>
              </div>
            )}

            <button
              onClick={() => setIsReadMore(!isReadMore)}
              className="btn-toggle-story"
              aria-expanded={isReadMore}
            >
              <span>{isReadMore ? "Show Less" : "Read Full Description"}</span>
            </button>
          </div>

          <div className="visual-column">
            <div className="visual-frame-container">
              <Image
                src={currentLandmark.image}
                alt={currentLandmark.title}
                fill
                sizes="(max-width: 900px) 100vw, 550px"
                className="visual-slide-img"
              />
              <div className="visual-frame-overlay">
                <span className="visual-frame-tag">{currentLandmark.tag}</span>
                <h3
                  className="visual-frame-title"
                  dangerouslySetInnerHTML={{ __html: currentLandmark.title }}
                />
                <p className="visual-frame-desc">{currentLandmark.desc}</p>

                <div className="slider-indicators">
                  {landmarkSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveSlide(index)}
                      className={`slider-dot ${index === activeSlide ? "active" : ""}`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAMILY PROGENITOR SHOWCASE */}
      <section id="family-progenitor" className="progenitor-showcase">
        <div className="progenitor-inner">
          <div className="ornate-title-wrapper">
            <span className="section-eyebrow">FAMILY TREE RECORD</span>
            <h2>Family Progenitor: Direct Descendants</h2>
            <p>
              Historical chart documenting the 16 direct children of Pa Sanni Abioye.
            </p>
          </div>

          <div className="tree-poster-card">
            <Image
              src="/assets/images/Pa sanni tree_LE_photos_v2_faces_x2.jpg"
              alt="Pa Sanni Abioye Direct Descendants Tree Chart"
              width={1100}
              height={650}
              priority
              className="tree-poster-img"
            />
            <div className="tree-poster-bar">
              <div className="tree-poster-caption">
                <h4>Pa Sanni Abioye Lineage Chart</h4>
                <p>16 Children and Their Respective Branches</p>
              </div>
              <Link href="/family" className="btn-view-tree">
                <span>Explore Family Tree</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MIGRATION HISTORY */}
      <section className="roots-section">
        <div className="roots-grid">
          <div className="roots-media-column">
            <div className="portrait-gold-frame">
              <Image
                src="/assets/images/Pas-sanni.jpg"
                alt="Pa Sanni Abioye Portrait"
                width={420}
                height={520}
                className="portrait-img"
              />
              <div className="portrait-caption">
                <h4>Pa Sanni Abioye</h4>
                <p>1856 &ndash; 1944 &bull; Family Progenitor</p>
              </div>
            </div>
          </div>

          <div className="roots-text-column">
            <span className="section-eyebrow">EARLY HISTORY</span>
            <h2 className="section-heading">
              Ancestral Roots and <br />
              <span className="gold-gradient-text">Founding Migration</span>
            </h2>

            <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "var(--text-body)" }}>
              The origin of the Sanni Abioye Family is traced to the Ajigbayin
              Family of Oke-Iremo, Ile-Ife. Pa Odunola, son of Pa Ariyewun,
              migrated from Ile-Ife during his youth, eventually settling in
              Abeokuta.
            </p>

            <div className="milestones-list">
              <div className="milestone-card">
                <div className="milestone-index">01</div>
                <div className="milestone-body">
                  <h4>Oke-Iremo, Ile-Ife</h4>
                  <p>
                    Pa Ariyewun of Ajigbayin Compound was blessed with daughters
                    and two sons, Odunola and his brother, in the historic town of
                    Ile-Ife.
                  </p>
                </div>
              </div>

              <div className="milestone-card">
                <div className="milestone-index">02</div>
                <div className="milestone-body">
                  <h4>Modakeke to Abeokuta</h4>
                  <p>
                    During childhood, the brothers relocated to stay with their
                    maternal aunt in Modakeke before the family resettled in
                    Abeokuta alongside cousin Olatidoye.
                  </p>
                </div>
              </div>

              <div className="milestone-card">
                <div className="milestone-index">03</div>
                <div className="milestone-body">
                  <h4>Onagboro and Gbagura Settlement</h4>
                  <p>
                    In Abeokuta, the family established the Sanni Abioye Family
                    House at Onagboro in Gbagura, which continues to serve as the
                    family seat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
