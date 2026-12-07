"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  formatPrintableLineageText,
  GenealogyBranch,
} from "@/lib/genealogy";
import PortraitFrame from "./PortraitFrame";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronRightSmallIcon,
  CloseStrokeIcon,
  CopyIcon,
  PrintIcon,
  SearchIcon,
  ShareLinkIcon,
} from "./FamilyIcons";

interface LineageDossierDrawerProps {
  branch: GenealogyBranch | null;
  allBranches: GenealogyBranch[];
  progenitorName: string;
  initialQuery?: string;
  highlightSubBranchIndex?: number | null;
  onClose: () => void;
  onNavigateBranch: (branch: GenealogyBranch) => void;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="ft-mark">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function LineageDossierDrawer({
  branch,
  allBranches,
  progenitorName,
  initialQuery = "",
  highlightSubBranchIndex = null,
  onClose,
  onNavigateBranch,
}: LineageDossierDrawerProps) {
  const [mounted, setMounted] = useState(false);
  const [localQuery, setLocalQuery] = useState(initialQuery);
  const [copiedMode, setCopiedMode] = useState<"none" | "link" | "text">("none");
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setLocalQuery(initialQuery);
    setCopiedMode("none");
  }, [branch?.id, initialQuery]);

  // Lock page scroll & handle Escape while open
  useEffect(() => {
    if (!branch) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [branch, onClose]);

  // Auto-scroll to highlighted sub-branch when jumping from search
  useEffect(() => {
    if (!branch || highlightSubBranchIndex === null) return;
    const timer = setTimeout(() => {
      const targetEl = bodyRef.current?.querySelector(
        `[data-subbranch-index="${highlightSubBranchIndex}"]`
      );
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [branch, highlightSubBranchIndex]);

  const filteredSubBranches = useMemo(() => {
    if (!branch) return [];
    const q = localQuery.trim().toLowerCase();
    if (!q) return branch.subBranches;
    return branch.subBranches.filter(
      (sub) =>
        sub.displayName.toLowerCase().includes(q) ||
        sub.rawName.toLowerCase().includes(q) ||
        sub.members.some(
          (m) =>
            m.displayName.toLowerCase().includes(q) ||
            m.rawName.toLowerCase().includes(q)
        )
    );
  }, [branch, localQuery]);

  if (!mounted || !branch) return null;

  const currentIdx = allBranches.findIndex((b) => b.id === branch.id);
  const prevBranch =
    currentIdx > 0 ? allBranches[currentIdx - 1] : null;
  const nextBranch =
    currentIdx >= 0 && currentIdx < allBranches.length - 1
      ? allBranches[currentIdx + 1]
      : null;

  const handleShareLink = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("branch", branch.id);
    if (localQuery.trim()) {
      url.searchParams.set("q", localQuery.trim());
    } else {
      url.searchParams.delete("q");
    }
    navigator.clipboard.writeText(url.toString());
    setCopiedMode("link");
    setTimeout(() => setCopiedMode("none"), 2400);
  };

  const handleCopyText = () => {
    const formatted = formatPrintableLineageText(branch, progenitorName);
    navigator.clipboard.writeText(formatted);
    setCopiedMode("text");
    setTimeout(() => setCopiedMode("none"), 2400);
  };

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <>
      <div
        className="ft-drawer-backdrop"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ft-dossier-heading"
      >
        <aside
          className="ft-drawer"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Midnight Navy Dossier Masthead */}
          <header className="ft-drawer-header">
            <div className="ft-drawer-top-row">
              <nav className="ft-drawer-breadcrumb" aria-label="Lineage path">
                <span>{progenitorName}</span>
                <ChevronRightSmallIcon size={12} />
                <span>
                  House {branch.houseRoman} &middot; {branch.houseShortName}
                </span>
                <ChevronRightSmallIcon size={12} />
                <span className="ft-drawer-crumb-current">
                  Branch {branch.paddedOrder}
                </span>
              </nav>

              <button
                ref={closeBtnRef}
                type="button"
                className="ft-drawer-close"
                onClick={onClose}
                aria-label="Close lineage dossier"
              >
                <CloseStrokeIcon size={18} />
              </button>
            </div>

            <div className="ft-drawer-identity">
              <PortraitFrame
                name={branch.displayName}
                image={branch.image}
                portraitKind={branch.portraitKind}
                monogram={branch.monogram}
                size="md"
                theme="dark"
              />
              <div className="ft-drawer-titles">
                <h2 id="ft-dossier-heading" className="ft-drawer-name">
                  {branch.displayName}
                </h2>
                {branch.epithet && (
                  <p className="ft-drawer-epithet">{branch.epithet}</p>
                )}
                <p className="ft-drawer-meta">
                  {branch.role} &middot; {branch.subBranches.length}{" "}
                  {branch.subBranches.length === 1
                    ? "Secondary Head"
                    : "Secondary Heads"}{" "}
                  &middot; {branch.totalDescendants} Documented Descendants
                </p>
                {branch.portraitKind === "monogram" && (
                  <p className="ft-drawer-portrait-note">
                    Archival portrait pending &mdash; dynasty monogram displayed
                  </p>
                )}
              </div>
            </div>

            {/* Utility Action Strip */}
            <div className="ft-drawer-actions">
              <button
                type="button"
                className="ft-drawer-action-btn"
                onClick={handleShareLink}
              >
                {copiedMode === "link" ? (
                  <CheckIcon size={15} />
                ) : (
                  <ShareLinkIcon size={15} />
                )}
                <span>
                  {copiedMode === "link" ? "Link Copied" : "Share Link"}
                </span>
              </button>

              <button
                type="button"
                className="ft-drawer-action-btn"
                onClick={handlePrint}
              >
                <PrintIcon size={15} />
                <span>Print Sheet</span>
              </button>

              <button
                type="button"
                className="ft-drawer-action-btn"
                onClick={handleCopyText}
              >
                {copiedMode === "text" ? (
                  <CheckIcon size={15} />
                ) : (
                  <CopyIcon size={15} />
                )}
                <span>
                  {copiedMode === "text" ? "Copied Text" : "Copy Lineage"}
                </span>
              </button>
            </div>
          </header>

          {/* Warm Parchment Lineage Ledger Body */}
          <div className="ft-drawer-body" ref={bodyRef}>
            <div className="ft-drawer-search-bar">
              <SearchIcon size={15} className="ft-drawer-search-icon" />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder={`Filter within ${branch.displayName}'s branch...`}
                aria-label={`Filter within ${branch.displayName}'s branch`}
                className="ft-drawer-search-input"
              />
              {localQuery && (
                <button
                  type="button"
                  className="ft-drawer-search-clear"
                  onClick={() => setLocalQuery("")}
                  aria-label="Clear branch filter"
                >
                  <CloseStrokeIcon size={14} />
                </button>
              )}
            </div>

            {filteredSubBranches.length === 0 ? (
              <div className="ft-drawer-empty">
                <p>
                  No descendants matching &ldquo;{localQuery}&rdquo; in this
                  branch.
                </p>
                <button
                  type="button"
                  className="ft-btn-navy"
                  onClick={() => setLocalQuery("")}
                >
                  Show All Sub-branches
                </button>
              </div>
            ) : (
              <ol className="ft-subbranch-ledger">
                {filteredSubBranches.map((sub) => {
                  const isTargetSub =
                    highlightSubBranchIndex === sub.index;

                  return (
                    <li
                      key={sub.index}
                      data-subbranch-index={sub.index}
                      className={`ft-subbranch-block ${
                        isTargetSub ? "is-target" : ""
                      }`}
                    >
                      <div className="ft-subbranch-header">
                        <span className="ft-subbranch-roman">{sub.roman}.</span>
                        <h3 className="ft-subbranch-name">
                          {highlightMatch(sub.displayName, localQuery)}
                        </h3>
                        <span className="ft-subbranch-tally">
                          {sub.members.length === 0
                            ? "Recorded head"
                            : sub.members.length === 1
                            ? "1 descendant"
                            : `${sub.members.length} descendants`}
                        </span>
                      </div>

                      {sub.members.length > 0 && (
                        <ol className="ft-descendants-tree">
                          {sub.members.map((member) => (
                            <li
                              key={member.index}
                              className="ft-descendant-node"
                            >
                              <span className="ft-descendant-letter">
                                {member.letter}.
                              </span>
                              <span className="ft-descendant-name">
                                {highlightMatch(member.displayName, localQuery)}
                              </span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          {/* Sticky Sibling Stepper Footer */}
          <footer className="ft-drawer-footer">
            <button
              type="button"
              className="ft-stepper-btn"
              disabled={!prevBranch}
              onClick={() => prevBranch && onNavigateBranch(prevBranch)}
            >
              <ArrowLeftIcon size={15} />
              <span className="ft-stepper-text">
                {prevBranch
                  ? `${prevBranch.paddedOrder}. ${prevBranch.displayName}`
                  : "First Branch"}
              </span>
            </button>

            <span className="ft-stepper-counter">
              {branch.paddedOrder} / {String(allBranches.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              className="ft-stepper-btn ft-stepper-btn--next"
              disabled={!nextBranch}
              onClick={() => nextBranch && onNavigateBranch(nextBranch)}
            >
              <span className="ft-stepper-text">
                {nextBranch
                  ? `${nextBranch.paddedOrder}. ${nextBranch.displayName}`
                  : "Last Branch"}
              </span>
              <ArrowRightIcon size={15} />
            </button>
          </footer>
        </aside>
      </div>

      {/* Dedicated Single-Branch Archival Print Sheet (visible only in @media print) */}
      <div className="ft-print-sheet" aria-hidden="true">
        <div className="ft-print-header">
          <div className="ft-print-dynasty">
            SANNI ABIOYE FAMILY ARCHIVE &middot; GBAGURA, ABEOKUTA
          </div>
          <h1>
            Branch {branch.paddedOrder}: {branch.displayName}
            {branch.epithet ? ` (${branch.epithet})` : ""}
          </h1>
          <p>
            Progenitor: {progenitorName} (1856&ndash;1944) &middot; House{" "}
            {branch.houseRoman}: {branch.houseName} &middot;{" "}
            {branch.subBranches.length} Secondary Heads &middot;{" "}
            {branch.totalDescendants} Documented Descendants
          </p>
        </div>

        <div className="ft-print-body">
          {branch.subBranches.map((sub) => (
            <div key={sub.index} className="ft-print-sub">
              <h2>
                {sub.roman}. {sub.displayName}
              </h2>
              {sub.members.length > 0 && (
                <ul>
                  {sub.members.map((m) => (
                    <li key={m.index}>
                      <span>{m.letter}.</span> {m.displayName}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </>,
    document.body
  );
}
