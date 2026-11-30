import React from "react";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Sanni Abioye Family History",
  description:
    "Explore the historical expansions of Pa Sanni Abioye in Erinle and Komi, the founding history of Abeokuta around Olumo Rock, and the Egba Anthem.",
};

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* 1. HERO BANNER */}
      <section className="about-hero-banner">
        <span className="royal-badge">HISTORICAL EXPANSIONS AND SETTLEMENT</span>
        <h1>Agricultural Enterprise and Egba History</h1>
        <p>
          The agricultural enterprise of Pa Sanni Abioye across Erinle and Komi,
          and the historical background of Abeokuta and the Egba settlement.
        </p>
      </section>

      {/* 2. MAIN STORY CONTAINER */}
      <div className="about-section-container">
        {/* STORY BLOCK 1: ERINLE & KOMI EXPANSIONS */}
        <section className="about-magazine-block">
          <div className="about-story-text">
            <span className="section-eyebrow">AGRICULTURAL SETTLEMENT</span>
            <h3>The Erinle and Komi Expansions</h3>
            <p>
              Having attained socioeconomic stability in Adeagba, Pa Sanni Abioye
              expanded his agricultural operations into Erinle Village, situated
              within the present-day Ado-Odo Local Government Area.
            </p>
            <p>
              Upon arrival in Erinle alongside his wives, Iya Onijogi and Iya
              Alaro, and his children, Sanni was received by the Awori settlers
              who were already established in the area. His first wife, Iya
              Adeagba, remained to manage affairs in Adeagba.
            </p>
            <p>
              At Erinle, Sanni acquired farmland and cultivated cocoa with the
              support of his family. He also participated actively in Islamic
              religious life in the village, eventually serving as the Chief Imam
              of the Erinle Central Mosque.
            </p>
            <p>
              He later extended farming activities into Komi Village with the
              support of his eldest son, Surakat, further expanding the family&apos;s
              agricultural holdings.
            </p>

            <div className="feature-pill-row">
              <span className="feature-pill">Cocoa Farming Enterprise</span>
              <span className="feature-pill">Chief Imam of Erinle Central Mosque</span>
              <span className="feature-pill">Agricultural Land Holdings</span>
              <span className="feature-pill">Succession by First Son (Surakat)</span>
            </div>
          </div>

          <div className="stacked-media-card">
            <div className="media-frame-primary">
              <Image
                src="/assets/images/family house 2.jpg"
                alt="Abioye Family Heritage House"
                width={600}
                height={450}
                className="media-zoom-img"
              />
            </div>
            <div className="media-badge-tag">
              Ancestral Homestead, Onagboro
            </div>
          </div>
        </section>

        {/* STORY BLOCK 2: SACRED EGBA FOUNDATIONS (REVERSED) */}
        <section className="about-magazine-block reverse">
          <div className="about-story-text">
            <span className="section-eyebrow">HISTORICAL SETTLEMENT</span>
            <h3>Original Egba Town and Olumo Rock</h3>
            <p>
              The original settlement of the Egba nation was centered around
              Olumo Rock in the Itoko area of Egba Alake. The Jagunna of Itoko
              historically serves as the Chief Priest of Olumo.
            </p>
            <p>
              Abeokuta was also historically known as <em>Oko Adagba</em> (Adagba&apos;s
              Farm), named after the hunter Adagba who discovered Olumo Rock while
              hunting from the Obantoko settlement during the migration period.
            </p>
            <p>
              Abeokuta holds an important place in Nigerian history. It was the
              residence of Reverend Henry Townsend, the birthplace of Nigeria&apos;s
              first newspaper (&ldquo;Iwe Irohin fun Awon Ara Egba ati Yoruba&rdquo;,
              founded in 1859), and one of the earliest Nigerian communities with
              a formal anthem.
            </p>

            <div className="feature-pill-row">
              <span className="feature-pill">Olumo Rock Settlement</span>
              <span className="feature-pill">Iwe Irohin (First Newspaper, 1859)</span>
              <span className="feature-pill">Egba Alake Royal Seat</span>
              <span className="feature-pill">Discovery by Hunter Adagba</span>
            </div>
          </div>

          <div className="stacked-media-card">
            <div className="media-frame-primary">
              <Image
                src="/assets/images/aafin.jpeg"
                alt="Aafin Alake of Egbaland Palace"
                width={600}
                height={450}
                className="media-zoom-img"
              />
            </div>
            <div className="media-badge-tag">
              Aafin Alake, Abeokuta
            </div>
          </div>
        </section>

        {/* STORY BLOCK 3: THE EGBA ANTHEM */}
        <section className="anthem-showcase-box">
          <div className="anthem-header">
            <span className="section-eyebrow">EGBA ANTHEM</span>
            <h2>L&apos;ori Oke Oun Petele: The Egba Anthem</h2>
            <p>
              The historical anthem of Egbaland commemorating freedom, heritage,
              and Olumo Rock.
            </p>
          </div>

          <div className="anthem-audio-suite">
            <div className="anthem-audio-info">
              <div className="anthem-audio-text">
                <h4>Traditional Egba Anthem</h4>
                <span>Archival Recording</span>
              </div>
            </div>

            <audio controls preload="metadata">
              <source
                src="/assets/Egba Anthem.mp3"
                type="audio/mpeg"
              />
              Your browser does not support audio playback.
            </audio>
          </div>

          <div className="anthem-lyrics-split">
            {/* YORUBA COLUMN */}
            <div className="lyrics-column">
              <div className="lyrics-column-header">
                <h4>Yoruba (Original Text)</h4>
              </div>

              <div className="lyrics-stanza">
                <span className="stanza-label">VERSE 1</span>
                <p className="stanza-text">
                  Lori oke oun petele,
                  <br />
                  Ibe l&apos;gbe bi mi o,
                  <br />
                  Ibe l&apos;gbe to mi dagba o,
                  <br />
                  Ile t&apos;ominira.
                </p>
              </div>

              <div className="lyrics-stanza">
                <span className="stanza-label">CHORUS</span>
                <p className="stanza-text">
                  Egba mi, ayo mi,
                  <br />
                  Ominira okan mi,
                  <br />
                  Fun mi ni&apos;bukun gbogbo,
                  <br />
                  Omo Olumo,
                  <br />
                  Egba mi ayo mi,
                  <br />
                  Omo Olumo ma gbagbe,
                  <br />
                  Egba ma gbagbe ile.
                </p>
              </div>

              <div className="lyrics-stanza">
                <span className="stanza-label">VERSE 2</span>
                <p className="stanza-text">
                  Maa yo l&apos;ori Olumo,
                  <br />
                  Maa yo l&apos;ori Olumo,
                  <br />
                  Ibe l&apos;gbe bi mi o,
                  <br />
                  Ibe l&apos;gbe to mi dagba o,
                  <br />
                  Ile t&apos;ominira.
                </p>
              </div>
            </div>

            {/* ENGLISH TRANSLATION COLUMN */}
            <div className="lyrics-column">
              <div className="lyrics-column-header">
                <h4>English Translation</h4>
              </div>

              <div className="lyrics-stanza">
                <span className="stanza-label">VERSE 1 TRANSLATION</span>
                <p className="stanza-text">
                  Upon the hills and vast plateaus,
                  <br />
                  There was I born,
                  <br />
                  There was I nurtured and raised,
                  <br />
                  A home of freedom.
                </p>
              </div>

              <div className="lyrics-stanza">
                <span className="stanza-label">CHORUS TRANSLATION</span>
                <p className="stanza-text">
                  My Egba, my joy,
                  <br />
                  Liberty of my soul,
                  <br />
                  Grant me all blessings,
                  <br />
                  Child of Olumo,
                  <br />
                  My Egba, my joy,
                  <br />
                  Child of Olumo, do not forget,
                  <br />
                  Egba child, do not forget home.
                </p>
              </div>

              <div className="lyrics-stanza">
                <span className="stanza-label">VERSE 2 TRANSLATION</span>
                <p className="stanza-text">
                  I shall rejoice upon Olumo,
                  <br />
                  I shall rejoice upon Olumo,
                  <br />
                  There was I born,
                  <br />
                  There was I nurtured and raised,
                  <br />
                  A home of freedom.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
