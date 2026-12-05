"use client";

import React, { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { wivesAndProgenitor, children16, FamilyMember } from "@/data/familyData";

interface ParsedSubBranch {
  head: string;
  members: string[];
}

interface ParsedBranch {
  member: FamilyMember;
  subBranches: ParsedSubBranch[];
  totalDescendants: number;
}

// Helper to parse the rawLineage string into clean structured data
function parseLineage(raw?: string): ParsedSubBranch[] {
  if (!raw) return [];
  const lines = raw.split("\n").map((l) => l.trim()).filter((l) => l.length > 0);
  const branches: ParsedSubBranch[] = [];
  let currentHead: string | null = null;
  let currentMembers: string[] = [];

  for (const line of lines) {
    if (/^[ivxlcdm]+\.\s+/i.test(line)) {
      if (currentHead) {
        branches.push({ head: currentHead, members: currentMembers });
      }
      currentHead = line.replace(/^[ivxlcdm]+\.\s+/i, "");
      currentMembers = [];
    } else if (/^[a-z]\.\s+/i.test(line)) {
      currentMembers.push(line.replace(/^[a-z]\.\s+/i, ""));
    }
  }

  if (currentHead) {
    branches.push({ head: currentHead, members: currentMembers });
  }

  return branches;
}

// Helper to highlight matching search text
function highlightText(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escapedQuery})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={i} className="search-highlight">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function FamilyPage() {
  const [selectedChild, setSelectedChild] = useState<FamilyMember | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [selectedWife, setSelectedWife] = useState<string>("all");
  const [viewLayout, setViewLayout] = useState<"cards" | "hierarchy">("cards");
  const [copiedLineage, setCopiedLineage] = useState(false);
  const [modalSearchInput, setModalSearchInput] = useState("");
  const [modalActiveQuery, setModalActiveQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedChild(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (!selectedChild) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedChild]);

  // Pre-parse all 16 children lineages
  const parsedBranches: ParsedBranch[] = useMemo(() => {
    return children16.map((child) => {
      const sub = parseLineage(child.rawLineage);
      const memberCount = sub.reduce((acc, s) => acc + s.members.length + 1, 0);
      return {
        member: child,
        subBranches: sub,
        totalDescendants: memberCount,
      };
    });
  }, []);

  // Grand total descendants count across the family
  const grandTotalDescendants = useMemo(() => {
    return parsedBranches.reduce((acc, b) => acc + b.totalDescendants, 0);
  }, [parsedBranches]);

  // Main search handler (supports live typing and submit)
  const handleMainSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchInput(val);
    setActiveQuery(val.trim());
  };

  const handleMainSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveQuery(searchInput.trim());
  };

  const handleClearMainSearch = () => {
    setSearchInput("");
    setActiveQuery("");
  };

  // Filter children based on active query and wife selection
  const filteredChildren = useMemo(() => {
    return parsedBranches.filter(({ member, subBranches }) => {
      // Wife filter logic
      if (selectedWife !== "all") {
        const idNum = parseInt(member.id.replace("child-", ""), 10);
        if (selectedWife === "wife-1" && !(idNum >= 1 && idNum <= 4)) return false;
        if (selectedWife === "wife-2" && !(idNum >= 5 && idNum <= 10)) return false;
        if (selectedWife === "wife-3" && !(idNum >= 11 && idNum <= 16)) return false;
      }

      if (!activeQuery) return true;

      const q = activeQuery.toLowerCase();
      if (member.name.toLowerCase().includes(q)) return true;
      return subBranches.some(
        (sub) =>
          sub.head.toLowerCase().includes(q) ||
          sub.members.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [parsedBranches, selectedWife, activeQuery]);

  // Count matching relatives for active search query
  const matchingRelativesCount = useMemo(() => {
    if (!activeQuery) return 0;
    const q = activeQuery.toLowerCase();
    let count = 0;
    for (const b of filteredChildren) {
      if (b.member.name.toLowerCase().includes(q)) count++;
      for (const sub of b.subBranches) {
        if (sub.head.toLowerCase().includes(q)) count++;
        for (const m of sub.members) {
          if (m.toLowerCase().includes(q)) count++;
        }
      }
    }
    return count;
  }, [filteredChildren, activeQuery]);

  // Open modal and pre-fill search if active
  const handleOpenBranch = (member: FamilyMember) => {
    setSelectedChild(member);
    if (activeQuery) {
      setModalSearchInput(activeQuery);
      setModalActiveQuery(activeQuery);
    } else {
      setModalSearchInput("");
      setModalActiveQuery("");
    }
  };

  // Selected child parsed details
  const activeParsedBranch = useMemo(() => {
    if (!selectedChild) return null;
    return parsedBranches.find((b) => b.member.id === selectedChild.id) || null;
  }, [selectedChild, parsedBranches]);

  // Modal search form submission
  const handleModalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalActiveQuery(modalSearchInput.trim());
  };

  const handleClearModalSearch = () => {
    setModalSearchInput("");
    setModalActiveQuery("");
  };

  // Filter subbranches inside modal
  const modalFilteredSubBranches = useMemo(() => {
    if (!activeParsedBranch) return [];
    if (!modalActiveQuery) return activeParsedBranch.subBranches;
    const q = modalActiveQuery.toLowerCase();
    return activeParsedBranch.subBranches.filter(
      (sub) =>
        sub.head.toLowerCase().includes(q) ||
        sub.members.some((m) => m.toLowerCase().includes(q))
    );
  }, [activeParsedBranch, modalActiveQuery]);

  const handleCopyLineage = () => {
    if (!selectedChild?.rawLineage) return;
    navigator.clipboard.writeText(selectedChild.rawLineage);
    setCopiedLineage(true);
    setTimeout(() => setCopiedLineage(false), 2500);
  };

  return (
    <div className="family-page">
      {/* 1. HERO BANNER */}
      <section className="family-hero-banner">
        <h1>The Sanni Abioye Family Tree</h1>
        <p>
          Historical records of the five generations descended from Pa Sanni
          Abioye, his three wives, and his sixteen children.
        </p>
      </section>

      <div className="family-container">
        {/* 2. STATS DASHBOARD */}
        <section className="family-stats-dashboard">
          <div className="family-stat-card">
            <div className="family-stat-val gold">1856</div>
            <div className="family-stat-lbl">Progenitor Birth</div>
          </div>
          <div className="family-stat-card">
            <div className="family-stat-val">3</div>
            <div className="family-stat-lbl">Wives</div>
          </div>
          <div className="family-stat-card">
            <div className="family-stat-val gold">16</div>
            <div className="family-stat-lbl">Primary Children</div>
          </div>
          <div className="family-stat-card">
            <div className="family-stat-val">{grandTotalDescendants}+</div>
            <div className="family-stat-lbl">Documented Descendants</div>
          </div>
        </section>

        {/* 3. PROGENITOR & WIVES SECTION */}
        <section className="progenitor-pedestal-section">
          <span className="section-eyebrow">FIRST GENERATION</span>
          <h2 style={{ fontSize: "2rem", marginBottom: "8px" }}>
            The Progenitor and Wives
          </h2>
          <p style={{ color: "#64748b", maxWidth: "680px", margin: "0 auto" }}>
            Pa Sanni Abioye and his three wives who raised the 16 primary children
            across Adeagba, Erinle, and Komi.
          </p>

          <div className="matriarchs-grid">
            {wivesAndProgenitor.map((member) => {
              const isSelected =
                (member.id === "progenitor" && selectedWife === "all") ||
                (member.id === selectedWife);

              const handleMatriarchClick = () => {
                if (member.id === "progenitor") {
                  setSelectedWife("all");
                } else if (selectedWife === member.id) {
                  setSelectedWife("all");
                } else {
                  setSelectedWife(member.id);
                }
              };

              return (
                <div
                  key={member.id}
                  onClick={handleMatriarchClick}
                  className={`matriarch-card ${
                    member.id === "progenitor" ? "progenitor" : ""
                  } ${isSelected ? "selected-matriarch" : ""}`}
                  title={`Click to filter by ${member.name}`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleMatriarchClick();
                    }
                  }}
                >
                  <div className="matriarch-avatar-ring">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={105}
                      height={105}
                    />
                  </div>
                  <span className="matriarch-role-badge">{member.role}</span>
                  <h3 className="matriarch-name">{member.name}</h3>
                  <p style={{ fontSize: "0.82rem", color: "#64748b" }}>
                    {member.id === "progenitor"
                      ? "Family Progenitor (All 16)"
                      : member.id === "wife-1"
                      ? "Mother of Children 1 to 4"
                      : member.id === "wife-2"
                      ? "Mother of Children 5 to 10"
                      : "Mother of Children 11 to 16"}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. TOOLBAR: SEARCH & FILTERS */}
        <section className="family-controls-toolbar">
          {/* Main Search Form */}
          <form onSubmit={handleMainSearchSubmit} className="family-search-form">
            <input
              type="text"
              placeholder="Search by relative name (e.g. Mubashir, Ubaidah, Taliat)..."
              value={searchInput}
              onChange={handleMainSearchChange}
              className="family-search-input"
            />
            <button type="submit" className="family-search-btn" title="Search">
              Search
            </button>
            {(searchInput || activeQuery) && (
              <button
                type="button"
                onClick={handleClearMainSearch}
                className="family-search-clear-btn"
                title="Clear Search"
              >
                Clear
              </button>
            )}
          </form>

          {/* Matriarch Filters */}
          <div className="family-filter-pills">
            <button
              className={`branch-filter-btn ${selectedWife === "all" ? "active" : ""}`}
              onClick={() => setSelectedWife("all")}
            >
              All 16 Children
            </button>
            <button
              className={`branch-filter-btn ${selectedWife === "wife-1" ? "active" : ""}`}
              onClick={() => setSelectedWife("wife-1")}
            >
              Iya Adeagba (1–4)
            </button>
            <button
              className={`branch-filter-btn ${selectedWife === "wife-2" ? "active" : ""}`}
              onClick={() => setSelectedWife("wife-2")}
            >
              Iya Onijogi (5–10)
            </button>
            <button
              className={`branch-filter-btn ${selectedWife === "wife-3" ? "active" : ""}`}
              onClick={() => setSelectedWife("wife-3")}
            >
              Iya Alaro (11–16)
            </button>
          </div>

          {/* Layout Toggle */}
          <div style={{ display: "flex", gap: "6px" }}>
            <button
              className={`branch-filter-btn ${viewLayout === "cards" ? "active" : ""}`}
              onClick={() => setViewLayout("cards")}
              title="Cards View"
            >
              Cards View
            </button>
            <button
              className={`branch-filter-btn ${viewLayout === "hierarchy" ? "active" : ""}`}
              onClick={() => setViewLayout("hierarchy")}
              title="Hierarchy View"
            >
              Hierarchy View
            </button>
          </div>
        </section>

        {/* Search Results Feedback Banner */}
        {activeQuery && (
          <div className="search-results-banner">
            <div>
              <strong>Search Query:</strong> &quot;{activeQuery}&quot; &bull;{" "}
              <span>
                Found <strong>{matchingRelativesCount}</strong> relative(s) across{" "}
                <strong>{filteredChildren.length}</strong> branch(es).
              </span>
            </div>
            <button
              onClick={handleClearMainSearch}
              style={{
                background: "var(--primary-navy)",
                color: "#ffffff",
                border: "none",
                padding: "6px 14px",
                borderRadius: "6px",
                fontSize: "0.82rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Clear Search
            </button>
          </div>
        )}

        {/* 5. PRIMARY CONTENT */}
        {viewLayout === "cards" ? (
          <section className="children-branches-grid">
            {filteredChildren.length === 0 ? (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "60px 20px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  border: "1px solid var(--gold-border)",
                }}
              >
                <h3>No descendants found</h3>
                <p style={{ color: "#64748b" }}>
                  No family member matching &quot;{activeQuery || searchInput}&quot; was found.
                  Clear search or change filter.
                </p>
                <button
                  className="btn-primary-gold"
                  onClick={() => {
                    handleClearMainSearch();
                    setSelectedWife("all");
                  }}
                  style={{ marginTop: "16px" }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredChildren.map(({ member, subBranches, totalDescendants }) => (
                <div
                  key={member.id}
                  className="branch-card"
                  onClick={() => handleOpenBranch(member)}
                >
                  <span className="branch-card-badge">{member.role}</span>

                  <div className="branch-avatar-ring">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={95}
                      height={95}
                    />
                  </div>

                  <span className="branch-order-label">PRIMARY BRANCH</span>
                  <h3 className="branch-child-name">
                    {highlightText(member.name, activeQuery)}
                  </h3>

                  <div className="branch-metrics-pill">
                    <span>
                      {subBranches.length} Sub-branches &bull; {totalDescendants} Descendants
                    </span>
                  </div>

                  <button className="btn-explore-branch">
                    <span>View Lineage</span>
                  </button>
                </div>
              ))
            )}
          </section>
        ) : (
          /* HIERARCHY TREE VIEW */
          <section
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "40px",
              border: "1px solid var(--gold-border)",
              boxShadow: "var(--shadow-md)",
              marginBottom: "60px",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "36px" }}>
              <span className="section-eyebrow">LINEAGE OUTLINE</span>
              <h2>Family Tree Outline</h2>
              <p style={{ color: "#64748b" }}>
                Select any primary branch below to view detailed descendants.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {filteredChildren.map(({ member, subBranches, totalDescendants }) => (
                <div
                  key={member.id}
                  onClick={() => handleOpenBranch(member)}
                  style={{
                    border: "1px solid #e2e8f0",
                    borderRadius: "16px",
                    padding: "20px 24px",
                    background: "#fcfbf8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "16px",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                  className="hierarchy-branch-row"
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                    <div
                      style={{
                        width: "60px",
                        height: "60px",
                        borderRadius: "50%",
                        overflow: "hidden",
                        border: "2px solid var(--accent-gold)",
                        flexShrink: 0,
                      }}
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={60}
                        height={60}
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: "0.78rem",
                          color: "var(--accent-gold)",
                          fontWeight: 700,
                          textTransform: "uppercase",
                        }}
                      >
                        {member.role}
                      </div>
                      <h4 style={{ fontSize: "1.1rem", color: "var(--primary-navy)" }}>
                        {highlightText(member.name, activeQuery)}
                      </h4>
                      <div style={{ fontSize: "0.85rem", color: "#64748b" }}>
                        {subBranches.length} Heads &bull; {totalDescendants} Documented Members
                      </div>
                    </div>
                  </div>

                  <button
                    className="btn-primary-gold"
                    onClick={() => handleOpenBranch(member)}
                    style={{ padding: "8px 18px", fontSize: "0.85rem" }}
                  >
                    View Lineage
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>

      {/* 6. LINEAGE MODAL (Portaled to document.body to sit cleanly above header stacking context) */}
      {mounted &&
        selectedChild &&
        activeParsedBranch &&
        createPortal(
          <div
            className="lineage-modal-overlay"
            onClick={() => setSelectedChild(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lineage-modal-heading"
          >
            <div
              className="lineage-modal-box"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="lineage-modal-header">
                <div className="lineage-modal-title-row">
                  <div className="lineage-modal-avatar">
                    <Image
                      src={selectedChild.image}
                      alt={selectedChild.name}
                      width={64}
                      height={64}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <span className="lineage-modal-badge">
                      {selectedChild.role} &bull; PRIMARY BRANCH
                    </span>
                    <h3 id="lineage-modal-heading" className="lineage-modal-title">
                      {selectedChild.name}
                    </h3>
                  </div>
                </div>

                <button
                  className="lineage-modal-close"
                  onClick={() => setSelectedChild(null)}
                  aria-label="Close dialog"
                >
                  &times;
                </button>
              </div>

              {/* Modal Body */}
              <div className="lineage-modal-body">
                {/* Search & Actions Bar inside modal */}
                <div className="lineage-modal-toolbar">
                  <form onSubmit={handleModalSearchSubmit} className="lineage-modal-search-form">
                    <input
                      type="text"
                      placeholder={`Search in ${selectedChild.name}'s lineage...`}
                      value={modalSearchInput}
                      onChange={(e) => {
                        setModalSearchInput(e.target.value);
                        setModalActiveQuery(e.target.value.trim());
                      }}
                      className="lineage-modal-search-input"
                    />
                    <button type="submit" className="family-search-btn">
                      Search
                    </button>
                    {(modalSearchInput || modalActiveQuery) && (
                      <button
                        type="button"
                        onClick={handleClearModalSearch}
                        className="family-search-clear-btn"
                      >
                        Clear
                      </button>
                    )}
                  </form>

                  <button
                    type="button"
                    className="btn-reader-action"
                    onClick={handleCopyLineage}
                    title="Copy complete lineage text to clipboard"
                  >
                    {copiedLineage ? "Copied" : "Copy Lineage"}
                  </button>
                </div>

                <div
                  style={{
                    fontSize: "0.9rem",
                    color: "#64748b",
                    marginBottom: "14px",
                  }}
                >
                  {modalActiveQuery ? (
                    <span>
                      Matching sub-branches for &quot;<strong>{modalActiveQuery}</strong>&quot; ({modalFilteredSubBranches.length} found):
                    </span>
                  ) : (
                    <span>
                      Showing {activeParsedBranch.subBranches.length} secondary heads and {activeParsedBranch.totalDescendants} documented family members:
                    </span>
                  )}
                </div>

                {/* Sub-branches Cards with Highlighting */}
                <div className="lineage-subbranches-list">
                  {modalFilteredSubBranches.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "30px", background: "#f8fafc", borderRadius: "12px" }}>
                      <p style={{ color: "#94a3b8", margin: "0 0 10px" }}>
                        No members matching &quot;{modalActiveQuery}&quot; found in this branch.
                      </p>
                      <button
                        type="button"
                        onClick={handleClearModalSearch}
                        className="btn-primary-gold"
                        style={{ padding: "6px 14px", fontSize: "0.82rem" }}
                      >
                        Show All In This Branch
                      </button>
                    </div>
                  ) : (
                    modalFilteredSubBranches.map((sub, idx) => (
                      <div key={idx} className="lineage-subbranch-card">
                        <div className={`subbranch-head ${sub.members.length > 0 ? "has-children" : ""}`}>
                          <span>{highlightText(sub.head, modalActiveQuery)}</span>
                          <span
                            className={`subbranch-count-pill ${
                              sub.members.length > 0 ? "populated" : "empty"
                            }`}
                          >
                            {sub.members.length === 1
                              ? "1 Descendant"
                              : `${sub.members.length} Descendants`}
                          </span>
                        </div>

                        {sub.members.length > 0 && (
                          <div className="subbranch-children-chips">
                            {sub.members.map((m, mIdx) => (
                              <span key={mIdx} className="descendant-chip">
                                {highlightText(m, modalActiveQuery)}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
