"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  GenealogyBranch,
  HouseId,
  MaternalHouse,
  ProgenitorRecord,
} from "@/lib/genealogy";
import PortraitFrame from "./PortraitFrame";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronRightSmallIcon,
  MapCompassIcon,
} from "./FamilyIcons";

interface MobileVerticalTreeProps {
  progenitor: ProgenitorRecord;
  houses: MaternalHouse[];
  selectedHouse: HouseId | "all";
  focusedBranchId: string | null;
  focusedSubBranchIndex: number | null;
  onOpenBranch: (branch: GenealogyBranch, subBranchIndex?: number) => void;
  onOpenFullscreenMap: () => void;
}

export default function MobileVerticalTree({
  progenitor,
  houses,
  selectedHouse,
  focusedBranchId,
  focusedSubBranchIndex,
  onOpenBranch,
  onOpenFullscreenMap,
}: MobileVerticalTreeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedHouses, setExpandedHouses] = useState<Record<string, boolean>>({
    "wife-1": true,
  });
  const [expandedBranches, setExpandedBranches] = useState<Record<string, boolean>>(
    {}
  );

  const visibleHouses = useMemo(() => {
    if (selectedHouse === "all") return houses;
    return houses.filter((h) => h.id === selectedHouse);
  }, [houses, selectedHouse]);

  // Automatically expand the selected house when filtered
  useEffect(() => {
    if (selectedHouse !== "all") {
      setExpandedHouses({ [selectedHouse]: true });
    }
  }, [selectedHouse]);

  // Auto-expand and scroll to a focused branch when jumping from search
  useEffect(() => {
    if (!focusedBranchId) return;
    const ownerHouse = houses.find((h) =>
      h.branches.some((b) => b.id === focusedBranchId)
    );
    if (ownerHouse) {
      setExpandedHouses((prev) => ({ ...prev, [ownerHouse.id]: true }));
    }
    setExpandedBranches((prev) => ({ ...prev, [focusedBranchId]: true }));

    const timer = setTimeout(() => {
      const target = containerRef.current?.querySelector(
        `[data-mobile-branch-id="${focusedBranchId}"]`
      );
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 160);
    return () => clearTimeout(timer);
  }, [focusedBranchId, houses]);

  const toggleHouse = (houseId: HouseId) => {
    setExpandedHouses((prev) => ({ ...prev, [houseId]: !prev[houseId] }));
  };

  const toggleBranch = (branchId: string) => {
    setExpandedBranches((prev) => ({ ...prev, [branchId]: !prev[branchId] }));
  };

  const allVisibleExpanded = visibleHouses.every((h) => expandedHouses[h.id]);
  const toggleAllHouses = () => {
    if (allVisibleExpanded) {
      setExpandedHouses({});
      setExpandedBranches({});
    } else {
      const next: Record<string, boolean> = {};
      for (const h of visibleHouses) next[h.id] = true;
      setExpandedHouses(next);
    }
  };

  return (
    <section
      ref={containerRef}
      className="ft-mtree-shell"
      aria-label="Interactive Vertical Family Tree"
    >
      <div className="ft-mtree-frame">
        {/* Top Utility Strip */}
        <div className="ft-mtree-toolbar">
          <button
            type="button"
            className="ft-mtree-map-btn"
            onClick={onOpenFullscreenMap}
          >
            <MapCompassIcon size={16} />
            <span>Fullscreen Spatial Map</span>
          </button>

          <button
            type="button"
            className="ft-mtree-toggle-btn"
            onClick={toggleAllHouses}
          >
            {allVisibleExpanded ? "Collapse Houses" : "Expand All"}
          </button>
        </div>

        {/* Tier 1: Progenitor Apex */}
        <div className="ft-mtree-progenitor">
          <PortraitFrame
            name={progenitor.displayName}
            image={progenitor.image}
            portraitKind={progenitor.portraitKind}
            monogram={progenitor.monogram}
            size="sm"
            theme="dark"
          />
          <div className="ft-mtree-progenitor-info">
            <span className="ft-mtree-meta">{progenitor.years}</span>
            <h2 className="ft-mtree-progenitor-name">{progenitor.displayName}</h2>
            <p className="ft-mtree-progenitor-sub">
              Progenitor &middot; 3 Houses &middot; 16 Primary Branches
            </p>
          </div>
        </div>

        {/* Vertical Golden Trunk */}
        <div className="ft-mtree-trunk" aria-hidden="true" />

        {/* Tier 2: Maternal Houses Rail */}
        <ol className="ft-mtree-houses">
          {visibleHouses.map((house) => {
            const isHouseOpen = Boolean(expandedHouses[house.id]);

            return (
              <li
                key={house.id}
                className={`ft-mtree-house-item ${isHouseOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="ft-mtree-house-trigger"
                  onClick={() => toggleHouse(house.id)}
                  aria-expanded={isHouseOpen}
                >
                  <span className="ft-mtree-house-seal" aria-hidden="true">
                    {house.roman}
                  </span>
                  <PortraitFrame
                    name={house.displayName}
                    image={house.image}
                    portraitKind={house.portraitKind}
                    monogram={house.monogram}
                    size="xs"
                    theme="dark"
                  />
                  <div className="ft-mtree-house-text">
                    <span className="ft-mtree-house-title">
                      {house.displayName}
                      {house.epithet && (
                        <em className="ft-mtree-house-epithet">
                          {" "}
                          ({house.epithet})
                        </em>
                      )}
                    </span>
                    <span className="ft-mtree-house-sub">
                      {house.branchRangeLabel} &middot; {house.totalDescendants}{" "}
                      members
                    </span>
                  </div>
                  <ChevronDownIcon
                    size={18}
                    className={`ft-mtree-chevron ${
                      isHouseOpen ? "is-rotated" : ""
                    }`}
                  />
                </button>

                {/* Tier 3: Primary Branches under this House */}
                {isHouseOpen && (
                  <ol className="ft-mtree-branches">
                    {house.branches.map((branch) => {
                      const isBranchOpen = Boolean(expandedBranches[branch.id]);
                      const isFocused = focusedBranchId === branch.id;

                      return (
                        <li
                          key={branch.id}
                          data-mobile-branch-id={branch.id}
                          className={`ft-mtree-branch-item ${
                            isBranchOpen ? "is-open" : ""
                          } ${isFocused ? "is-focused" : ""}`}
                        >
                          <div className="ft-mtree-branch-row">
                            <button
                              type="button"
                              className="ft-mtree-branch-expand"
                              onClick={() => toggleBranch(branch.id)}
                              aria-expanded={isBranchOpen}
                            >
                              <PortraitFrame
                                name={branch.displayName}
                                image={branch.image}
                                portraitKind={branch.portraitKind}
                                monogram={branch.monogram}
                                size="xs"
                                theme="dark"
                              />
                              <div className="ft-mtree-branch-text">
                                <span className="ft-mtree-branch-ordinal">
                                  Branch {branch.paddedOrder} &middot;{" "}
                                  {branch.subBranches.length}{" "}
                                  {branch.subBranches.length === 1
                                    ? "head"
                                    : "heads"}{" "}
                                  &middot; {branch.totalDescendants}
                                </span>
                                <span className="ft-mtree-branch-name">
                                  {branch.displayName}
                                </span>
                              </div>
                              <ChevronDownIcon
                                size={16}
                                className={`ft-mtree-chevron ${
                                  isBranchOpen ? "is-rotated" : ""
                                }`}
                              />
                            </button>

                            <button
                              type="button"
                              className="ft-mtree-dossier-btn"
                              onClick={() => onOpenBranch(branch)}
                              aria-label={`Open full lineage dossier for ${branch.displayName}`}
                            >
                              <span>Dossier</span>
                              <ArrowRightIcon size={14} />
                            </button>
                          </div>

                          {/* Tier 4: Inline Gen 3 Secondary Heads */}
                          {isBranchOpen && (
                            <ol className="ft-mtree-subs">
                              {branch.subBranches.map((sub) => {
                                const isSubFocused =
                                  isFocused &&
                                  focusedSubBranchIndex === sub.index;

                                return (
                                  <li
                                    key={sub.index}
                                    className={`ft-mtree-sub-item ${
                                      isSubFocused ? "is-focused" : ""
                                    }`}
                                  >
                                    <button
                                      type="button"
                                      className="ft-mtree-sub-btn"
                                      onClick={() =>
                                        onOpenBranch(branch, sub.index)
                                      }
                                    >
                                      <span className="ft-mtree-sub-roman">
                                        {sub.roman}.
                                      </span>
                                      <span className="ft-mtree-sub-name">
                                        {sub.displayName}
                                      </span>
                                      <span className="ft-mtree-sub-count">
                                        {sub.members.length}
                                      </span>
                                      <ChevronRightSmallIcon
                                        size={14}
                                        className="ft-mtree-sub-arrow"
                                      />
                                    </button>
                                  </li>
                                );
                              })}
                            </ol>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
