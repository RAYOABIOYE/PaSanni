"use client";

import React, { useEffect, useRef, useState } from "react";
import { AncestrySearchResult, HouseId } from "@/lib/genealogy";
import {
  ChevronRightSmallIcon,
  CloseStrokeIcon,
  FolioGridIcon,
  SearchIcon,
  TreeNodesIcon,
} from "./FamilyIcons";

interface AncestryCommandBarProps {
  query: string;
  onQueryChange: (val: string) => void;
  searchResults: AncestrySearchResult[];
  totalMatches: number;
  selectedHouse: HouseId | "all";
  onSelectHouse: (houseId: HouseId | "all") => void;
  viewMode: "folio" | "tree";
  onViewModeChange: (mode: "folio" | "tree") => void;
  onSelectSearchResult: (result: AncestrySearchResult) => void;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return parts.map((part, idx) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={idx} className="ft-mark">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

const HOUSE_FILTERS: { id: HouseId | "all"; label: string }[] = [
  { id: "all", label: "All 16" },
  { id: "wife-1", label: "I · Adeagba" },
  { id: "wife-2", label: "II · Onijogi" },
  { id: "wife-3", label: "III · Alaro" },
];

export default function AncestryCommandBar({
  query,
  onQueryChange,
  searchResults,
  totalMatches,
  selectedHouse,
  onSelectHouse,
  viewMode,
  onViewModeChange,
  onSelectSearchResult,
}: AncestryCommandBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Global "/" shortcut to focus the relative finder
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, []);

  // Close results dropdown on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, selectedHouse]);

  const showDropdown = dropdownOpen && query.trim().length > 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown || searchResults.length === 0) {
      if (e.key === "Escape") {
        onQueryChange("");
        setDropdownOpen(false);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + searchResults.length) % searchResults.length
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = searchResults[activeIndex];
      if (chosen) {
        onSelectSearchResult(chosen);
        setDropdownOpen(false);
      }
    } else if (e.key === "Escape") {
      setDropdownOpen(false);
    }
  };

  return (
    <div className="ft-command-bar-shell">
      <div className="ft-command-bar">
        {/* Instant 5-Gen Ancestry Path Finder */}
        <div className="ft-search-cluster" ref={containerRef}>
          <div className="ft-search-field">
            <SearchIcon size={17} className="ft-search-icon" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                onQueryChange(e.target.value);
                setDropdownOpen(true);
              }}
              onFocus={() => {
                if (query.trim()) setDropdownOpen(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Find any relative across 5 generations (e.g. Ubaidah, Mubashir, Taliat)..."
              aria-label="Find any relative across 5 generations"
              aria-expanded={showDropdown}
              aria-controls="ft-ancestry-results"
              className="ft-search-input"
              autoComplete="off"
            />
            {query ? (
              <button
                type="button"
                className="ft-search-clear"
                onClick={() => {
                  onQueryChange("");
                  setDropdownOpen(false);
                  inputRef.current?.focus();
                }}
                aria-label="Clear relative search"
              >
                <CloseStrokeIcon size={15} />
              </button>
            ) : (
              <kbd className="ft-search-kbd" aria-hidden="true">
                /
              </kbd>
            )}
          </div>

          {/* Live 5-Generation Ancestry Path Dropdown */}
          {showDropdown && (
            <div
              id="ft-ancestry-results"
              className="ft-search-popover"
              role="listbox"
              aria-label="Matching relatives and ancestry paths"
            >
              <div className="ft-search-popover-header">
                <span>
                  {totalMatches === 0
                    ? `No documented relatives matching "${query.trim()}"`
                    : `${totalMatches} documented ${
                        totalMatches === 1 ? "match" : "matches"
                      } — select a relative to open their branch`}
                </span>
                {selectedHouse !== "all" && totalMatches === 0 && (
                  <button
                    type="button"
                    className="ft-inline-link-btn"
                    onClick={() => onSelectHouse("all")}
                  >
                    Search all 3 houses
                  </button>
                )}
              </div>

              {searchResults.length > 0 && (
                <ul className="ft-search-results-list">
                  {searchResults.map((res, idx) => (
                    <li key={res.uid} role="option" aria-selected={idx === activeIndex}>
                      <button
                        type="button"
                        className={`ft-search-result-btn ${
                          idx === activeIndex ? "is-highlighted" : ""
                        }`}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          onSelectSearchResult(res);
                          setDropdownOpen(false);
                        }}
                      >
                        <div className="ft-search-result-top">
                          <span className="ft-search-result-name">
                            {highlightMatch(res.displayName, query)}
                          </span>
                          <span className="ft-search-gen-tag">
                            {res.generationLabel}
                          </span>
                        </div>
                        <div className="ft-search-path" aria-label="Lineage path">
                          {res.path.map((segment, sIdx) => (
                            <React.Fragment key={`${res.uid}-p-${sIdx}`}>
                              {sIdx > 0 && (
                                <ChevronRightSmallIcon
                                  size={12}
                                  className="ft-path-chevron"
                                />
                              )}
                              <span
                                className={
                                  sIdx === res.path.length - 1
                                    ? "ft-path-leaf"
                                    : "ft-path-ancestor"
                                }
                              >
                                {segment}
                              </span>
                            </React.Fragment>
                          ))}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* House Filters + View Switcher */}
        <div className="ft-controls-right">
          <div className="ft-house-filters" role="group" aria-label="Filter by maternal house">
            {HOUSE_FILTERS.map((hf) => (
              <button
                key={hf.id}
                type="button"
                className={`ft-filter-pill ${
                  selectedHouse === hf.id ? "is-active" : ""
                }`}
                onClick={() => onSelectHouse(hf.id)}
                aria-pressed={selectedHouse === hf.id}
              >
                {hf.label}
              </button>
            ))}
          </div>

          <div
            className="ft-view-switch"
            role="tablist"
            aria-label="Family tree display mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "folio"}
              className={`ft-view-tab ${viewMode === "folio" ? "is-active" : ""}`}
              onClick={() => onViewModeChange("folio")}
            >
              <FolioGridIcon size={15} />
              <span>Pedigree Folio</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "tree"}
              className={`ft-view-tab ${viewMode === "tree" ? "is-active" : ""}`}
              onClick={() => onViewModeChange("tree")}
            >
              <TreeNodesIcon size={15} />
              <span>Interactive Tree</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
