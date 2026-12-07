import React from "react";
import {
  DynastyStats,
  HouseId,
  MaternalHouse,
  ProgenitorRecord,
} from "@/lib/genealogy";
import PortraitFrame from "./PortraitFrame";
import { ChartArchiveIcon } from "./FamilyIcons";

interface CeremonialCrownProps {
  progenitor: ProgenitorRecord;
  houses: MaternalHouse[];
  stats: DynastyStats;
  selectedHouse: HouseId | "all";
  onSelectHouse: (houseId: HouseId | "all") => void;
  onOpenHistoricalChart: () => void;
}

export default function CeremonialCrown({
  progenitor,
  houses,
  stats,
  selectedHouse,
  onSelectHouse,
  onOpenHistoricalChart,
}: CeremonialCrownProps) {
  return (
    <section className="ft-crown" aria-label="Sanni Abioye Progenitor and Maternal Houses">
      <div className="ft-crown-inner">
        {/* Editorial Masthead — heading leads directly without an eyebrow */}
        <header className="ft-masthead">
          <h1 className="ft-masthead-title">The Sanni Abioye Lineage</h1>
          <p className="ft-masthead-lead">
            Five generations descended from Pa Sanni Abioye of Gbagura, Abeokuta —
            organized by his three maternal houses and sixteen primary branches.
          </p>

          <div className="ft-telemetry-row">
            <dl className="ft-telemetry-list">
              <div className="ft-telemetry-item">
                <dt>Origin</dt>
                <dd>{stats.birthYear} &ndash; {stats.deathYear}</dd>
              </div>
              <div className="ft-telemetry-sep" aria-hidden="true" />
              <div className="ft-telemetry-item">
                <dt>Houses</dt>
                <dd>{stats.housesCount}</dd>
              </div>
              <div className="ft-telemetry-sep" aria-hidden="true" />
              <div className="ft-telemetry-item">
                <dt>Primary Branches</dt>
                <dd>{stats.primaryBranchesCount}</dd>
              </div>
              <div className="ft-telemetry-sep" aria-hidden="true" />
              <div className="ft-telemetry-item">
                <dt>Documented Records</dt>
                <dd>{stats.totalDocumentedDescendants}+</dd>
              </div>
            </dl>

            <button
              type="button"
              className="ft-chart-trigger"
              onClick={onOpenHistoricalChart}
            >
              <ChartArchiveIcon size={15} />
              <span>Original 16-Branch Chart</span>
            </button>
          </div>
        </header>

        {/* Architectural Pedigree Apex: Progenitor -> Golden SVG Trunk -> 3 Maternal Houses */}
        <div className="ft-apex-pedigree">
          <div className="ft-progenitor-wrap">
            <button
              type="button"
              className={`ft-progenitor-monument ${
                selectedHouse === "all" ? "is-active" : ""
              }`}
              onClick={() => onSelectHouse("all")}
              aria-pressed={selectedHouse === "all"}
            >
              <PortraitFrame
                name={progenitor.displayName}
                image={progenitor.image}
                portraitKind={progenitor.portraitKind}
                monogram={progenitor.monogram}
                size="progenitor"
                theme="dark"
                priority
              />
              <div className="ft-progenitor-meta">
                <span className="ft-progenitor-years">{progenitor.years}</span>
                <h2 className="ft-progenitor-name">{progenitor.displayName}</h2>
                <p className="ft-progenitor-epithet">{progenitor.epithet}</p>
                <span className="ft-progenitor-scope">
                  Progenitor &middot; All 16 Branches
                </span>
              </div>
            </button>
          </div>

          {/* Desktop / Tablet SVG Orthogonal Brass Lineage Connectors */}
          <div className="ft-crown-connectors" aria-hidden="true">
            <svg
              viewBox="0 0 900 74"
              preserveAspectRatio="none"
              className="ft-crown-svg"
            >
              {/* Main trunk from Progenitor */}
              <path
                d="M 450 0 L 450 36"
                className="ft-stem-line ft-stem-line--primary"
              />
              {/* Horizontal distribution beam */}
              <path
                d="M 150 36 L 750 36"
                className="ft-stem-line"
              />
              {/* Drops to House I, II, III */}
              <path
                d="M 150 36 L 150 72"
                className={`ft-stem-line ${
                  selectedHouse === "all" || selectedHouse === "wife-1"
                    ? "is-lit"
                    : "is-dim"
                }`}
              />
              <path
                d="M 450 36 L 450 72"
                className={`ft-stem-line ${
                  selectedHouse === "all" || selectedHouse === "wife-2"
                    ? "is-lit"
                    : "is-dim"
                }`}
              />
              <path
                d="M 750 36 L 750 72"
                className={`ft-stem-line ${
                  selectedHouse === "all" || selectedHouse === "wife-3"
                    ? "is-lit"
                    : "is-dim"
                }`}
              />
              {/* Joint nodes */}
              <circle cx="450" cy="36" r="3.5" className="ft-stem-node" />
              <circle cx="150" cy="36" r="2.5" className="ft-stem-node" />
              <circle cx="750" cy="36" r="2.5" className="ft-stem-node" />
            </svg>
          </div>

          {/* Mobile Vertical Connector Stem */}
          <div className="ft-crown-mobile-stem" aria-hidden="true" />

          {/* 3 Maternal House Pedestals */}
          <div className="ft-houses-row">
            {houses.map((house) => {
              const isSelected = selectedHouse === house.id;
              const isDimmed =
                selectedHouse !== "all" && selectedHouse !== house.id;

              return (
                <button
                  key={house.id}
                  type="button"
                  onClick={() =>
                    onSelectHouse(isSelected ? "all" : house.id)
                  }
                  className={`ft-house-pedestal ${
                    isSelected ? "is-selected" : ""
                  } ${isDimmed ? "is-dimmed" : ""}`}
                  aria-pressed={isSelected}
                >
                  <div className="ft-house-pedestal-top">
                    <span className="ft-house-roman">House {house.roman}</span>
                    <span className="ft-house-range">
                      {house.branchRangeLabel}
                    </span>
                  </div>

                  <div className="ft-house-pedestal-body">
                    <PortraitFrame
                      name={house.displayName}
                      image={house.image}
                      portraitKind={house.portraitKind}
                      monogram={house.monogram}
                      size="sm"
                      theme="dark"
                    />
                    <div className="ft-house-pedestal-info">
                      <h3 className="ft-house-pedestal-name">
                        {house.displayName}
                      </h3>
                      {house.epithet && (
                        <span className="ft-house-pedestal-epithet">
                          {house.epithet}
                        </span>
                      )}
                      <span className="ft-house-pedestal-stats">
                        {house.branches.length} branches &middot;{" "}
                        {house.totalDescendants} members
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
