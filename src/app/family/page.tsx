"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AncestrySearchResult,
  buildDynastyGraph,
  GenealogyBranch,
  HouseId,
  MaternalHouse,
  searchDirectory,
} from "@/lib/genealogy";
import CeremonialCrown from "@/components/family/CeremonialCrown";
import AncestryCommandBar from "@/components/family/AncestryCommandBar";
import PedigreeFolioView from "@/components/family/PedigreeFolioView";
import InteractiveTreeCanvas from "@/components/family/InteractiveTreeCanvas";
import LineageDossierDrawer from "@/components/family/LineageDossierDrawer";
import HistoricalChartLightbox from "@/components/family/HistoricalChartLightbox";
import "./family.css";

export default function FamilyPage() {
  const dynasty = useMemo(() => buildDynastyGraph(), []);

  const [selectedHouse, setSelectedHouse] = useState<HouseId | "all">("all");
  const [viewMode, setViewMode] = useState<"folio" | "tree">("folio");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeBranchId, setActiveBranchId] = useState<string | null>(null);
  const [drawerInitialQuery, setDrawerInitialQuery] = useState("");
  const [highlightSubBranchIndex, setHighlightSubBranchIndex] = useState<
    number | null
  >(null);
  const [focusedTreeBranchId, setFocusedTreeBranchId] = useState<string | null>(
    null
  );
  const [focusedTreeSubIndex, setFocusedTreeSubIndex] = useState<number | null>(
    null
  );
  const [focusedTreeMemberIndex, setFocusedTreeMemberIndex] = useState<
    number | null
  >(null);
  const [chartOpen, setChartOpen] = useState(false);

  // Sync initial deep-link query params (?branch=child-13&q=Ubaidah) on client mount
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const branchParam = params.get("branch");
      const qParam = params.get("q") || "";

      if (qParam) {
        setSearchQuery(qParam);
        setDrawerInitialQuery(qParam);
      }

      if (
        branchParam &&
        dynasty.allBranches.some((b) => b.id === branchParam)
      ) {
        setActiveBranchId(branchParam);
      } else {
        setActiveBranchId(null);
      }
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [dynasty.allBranches]);

  const updateUrlBranch = (branchId: string | null, queryText?: string) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (branchId) {
      url.searchParams.set("branch", branchId);
    } else {
      url.searchParams.delete("branch");
    }
    if (queryText && queryText.trim()) {
      url.searchParams.set("q", queryText.trim());
    } else if (!branchId) {
      url.searchParams.delete("q");
    }
    window.history.replaceState({}, "", url.toString());
  };

  // Live 5-generation directory search results
  const { results: searchResults, totalMatches } = useMemo(() => {
    return searchDirectory(dynasty.directory, searchQuery, selectedHouse);
  }, [dynasty.directory, searchQuery, selectedHouse]);

  // Filtered houses & branches for Pedigree Folio View
  const filteredHouses: MaternalHouse[] = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dynasty.houses
      .filter((h) => selectedHouse === "all" || h.id === selectedHouse)
      .map((house) => {
        if (!q) return house;
        const matchingBranches = house.branches.filter((branch) => {
          if (
            branch.displayName.toLowerCase().includes(q) ||
            branch.rawName.toLowerCase().includes(q)
          ) {
            return true;
          }
          return branch.subBranches.some(
            (sub) =>
              sub.displayName.toLowerCase().includes(q) ||
              sub.rawName.toLowerCase().includes(q) ||
              sub.members.some(
                (m) =>
                  m.displayName.toLowerCase().includes(q) ||
                  m.rawName.toLowerCase().includes(q)
              )
          );
        });

        return {
          ...house,
          branches: matchingBranches,
        };
      });
  }, [dynasty.houses, selectedHouse, searchQuery]);

  const activeBranch = useMemo(() => {
    if (!activeBranchId) return null;
    return dynasty.allBranches.find((b) => b.id === activeBranchId) || null;
  }, [activeBranchId, dynasty.allBranches]);

  const handleOpenBranch = (
    branch: GenealogyBranch,
    subBranchIndex?: number
  ) => {
    setActiveBranchId(branch.id);
    setDrawerInitialQuery(searchQuery.trim());
    setHighlightSubBranchIndex(
      typeof subBranchIndex === "number" ? subBranchIndex : null
    );
    updateUrlBranch(branch.id, searchQuery.trim());
  };

  const handleCloseDrawer = () => {
    setActiveBranchId(null);
    setHighlightSubBranchIndex(null);
    updateUrlBranch(null);
  };

  const handleNavigateBranch = (branch: GenealogyBranch) => {
    setActiveBranchId(branch.id);
    setDrawerInitialQuery("");
    setHighlightSubBranchIndex(null);
    updateUrlBranch(branch.id);
  };

  const handleSelectSearchResult = (result: AncestrySearchResult) => {
    // Matriarch selection focuses that House
    if (result.generation === 1 && result.houseId) {
      setSelectedHouse(result.houseId);
      return;
    }

    if (result.branchId) {
      const targetBranch = dynasty.allBranches.find(
        (b) => b.id === result.branchId
      );
      if (!targetBranch) return;

      if (viewMode === "tree") {
        if (selectedHouse !== "all" && selectedHouse !== targetBranch.houseId) {
          setSelectedHouse("all");
        }
        setFocusedTreeBranchId(targetBranch.id);
        setFocusedTreeSubIndex(
          typeof result.subBranchIndex === "number"
            ? result.subBranchIndex
            : null
        );
        setFocusedTreeMemberIndex(
          typeof result.memberIndex === "number" ? result.memberIndex : null
        );
      } else {
        setActiveBranchId(targetBranch.id);
        setDrawerInitialQuery(result.displayName);
        setHighlightSubBranchIndex(
          typeof result.subBranchIndex === "number"
            ? result.subBranchIndex
            : null
        );
        updateUrlBranch(targetBranch.id, result.displayName);
      }
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedHouse("all");
    setFocusedTreeBranchId(null);
    setFocusedTreeSubIndex(null);
    setFocusedTreeMemberIndex(null);
  };

  const handleViewModeChange = (mode: "folio" | "tree") => {
    setViewMode(mode);
    if (mode === "tree" && typeof window !== "undefined" && window.innerWidth > 768) {
      requestAnimationFrame(() => {
        const el = document.getElementById("ft-interactive-tree-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <div className="ft-root">
      {/* Register 1: Midnight Navy Ceremonial Crown */}
      <CeremonialCrown
        progenitor={dynasty.progenitor}
        houses={dynasty.houses}
        stats={dynasty.stats}
        selectedHouse={selectedHouse}
        onSelectHouse={setSelectedHouse}
        onOpenHistoricalChart={() => setChartOpen(true)}
      />

      {/* Sticky Ancestry Command Bar */}
      <AncestryCommandBar
        query={searchQuery}
        onQueryChange={setSearchQuery}
        searchResults={searchResults}
        totalMatches={totalMatches}
        selectedHouse={selectedHouse}
        onSelectHouse={setSelectedHouse}
        viewMode={viewMode}
        onViewModeChange={handleViewModeChange}
        onSelectSearchResult={handleSelectSearchResult}
      />

      {/* Register 2 (Pedigree Folio) or Register 3 (Interactive Zoomable Tree) */}
      {viewMode === "folio" ? (
        <PedigreeFolioView
          houses={filteredHouses}
          activeQuery={searchQuery}
          onOpenBranch={(branch) => handleOpenBranch(branch)}
          onResetFilters={handleResetFilters}
        />
      ) : (
        <InteractiveTreeCanvas
          progenitor={dynasty.progenitor}
          houses={dynasty.houses}
          selectedHouse={selectedHouse}
          focusedBranchId={focusedTreeBranchId}
          focusedSubBranchIndex={focusedTreeSubIndex}
          focusedMemberIndex={focusedTreeMemberIndex}
          onOpenBranch={handleOpenBranch}
        />
      )}

      {/* Full-Height Slide-Over Archival Dossier Drawer */}
      <LineageDossierDrawer
        branch={activeBranch}
        allBranches={dynasty.allBranches}
        progenitorName={dynasty.progenitor.displayName}
        initialQuery={drawerInitialQuery}
        highlightSubBranchIndex={highlightSubBranchIndex}
        onClose={handleCloseDrawer}
        onNavigateBranch={handleNavigateBranch}
      />

      {/* Original Historical 16-Branch Portrait Chart Lightbox */}
      <HistoricalChartLightbox
        open={chartOpen}
        onClose={() => setChartOpen(false)}
      />
    </div>
  );
}
