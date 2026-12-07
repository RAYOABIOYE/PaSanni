"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  GenealogyBranch,
  GenealogyDescendant,
  GenealogySubBranch,
  HouseId,
  MaternalHouse,
  ProgenitorRecord,
} from "@/lib/genealogy";
import PortraitFrame from "./PortraitFrame";
import MobileVerticalTree from "./MobileVerticalTree";
import {
  ArrowRightIcon,
  ChevronRightSmallIcon,
  ExitFullscreenIcon,
  ExpandFullscreenIcon,
  FitViewIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "./FamilyIcons";

interface InteractiveTreeCanvasProps {
  progenitor: ProgenitorRecord;
  houses: MaternalHouse[];
  selectedHouse: HouseId | "all";
  focusedBranchId: string | null;
  focusedSubBranchIndex: number | null;
  focusedMemberIndex?: number | null;
  onOpenBranch: (branch: GenealogyBranch, subBranchIndex?: number) => void;
}

interface PositionedNode<T> {
  x: number; // center X
  y: number; // center Y
  data: T;
}

interface TreeEdge {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  tier: "primary" | "secondary" | "sub" | "leaf";
  houseId: HouseId;
  branchId?: string;
  subIndex?: number;
}

interface RectBox {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

type CameraTarget = "progenitor" | HouseId | "fit";

// Left-to-Right 5-column card dimensions & column center-X coordinates
const PROG_W = 246;
const PROG_H = 104;
const HOUSE_W = 252;
const HOUSE_H = 88;
const BRANCH_W = 286;
const BRANCH_H = 86;
const SUB_W = 266;
const SUB_H = 60;
const LEAF_W = 264;
const LEAF_H = 44;

const X_PROG = 165;
const X_HOUSE = 505;
const X_BRANCH = 885;
const X_SUB = 1275;
const X_LEAF = 1645;

const LEAF_GAP = 10;
const SUB_GAP = 12;
const BRANCH_GAP = 16;
const HOUSE_BLOCK_GAP = 32;
const TOP_PAD = 72;

export default function InteractiveTreeCanvas({
  progenitor,
  houses,
  selectedHouse,
  focusedBranchId,
  focusedSubBranchIndex,
  focusedMemberIndex = null,
  onOpenBranch,
}: InteractiveTreeCanvasProps) {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Smart Focus Accordion state
  const [activeHouseId, setActiveHouseId] = useState<HouseId>(
    selectedHouse !== "all" ? selectedHouse : "wife-1"
  );
  const [showAllHouses, setShowAllHouses] = useState(false);
  const [activeBranchId, setActiveBranchId] = useState<string | null>(null);
  const [activeSubIndex, setActiveSubIndex] = useState<number | null>(null);
  const [hoveredBranchId, setHoveredBranchId] = useState<string | null>(null);

  // Camera state + synced refs for rapid centered zoom / pinch
  const [zoom, setZoom] = useState(0.95);
  const [pan, setPan] = useState({ x: 32, y: 24 });
  const zoomRef = useRef(0.95);
  const panRef = useRef({ x: 32, y: 24 });
  zoomRef.current = zoom;
  panRef.current = pan;

  const [dragging, setDragging] = useState(false);
  const [isGliding, setIsGliding] = useState(false);
  const [activeCamera, setActiveCamera] = useState<CameraTarget>("wife-1");

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const panOriginRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const pinchRef = useRef<{
    distance: number;
    midX: number;
    midY: number;
    zoom: number;
    panX: number;
    panY: number;
  } | null>(null);
  const lastTapRef = useRef<{ time: number; x: number; y: number }>({
    time: 0,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Lock body scroll & Escape handler while Fullscreen Mode is active
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isFullscreen]);

  // Sync external House filter pill changes
  useEffect(() => {
    if (selectedHouse !== "all") {
      setActiveHouseId(selectedHouse);
      setShowAllHouses(false);
      setActiveBranchId(null);
      setActiveSubIndex(null);
      setActiveCamera(selectedHouse);
    }
  }, [selectedHouse]);

  // Sync external Ancestry Path Search jump
  useEffect(() => {
    if (!focusedBranchId) return;
    const ownerHouse = houses.find((h) =>
      h.branches.some((b) => b.id === focusedBranchId)
    );
    if (ownerHouse) {
      setActiveHouseId(ownerHouse.id);
      setShowAllHouses(false);
      setActiveCamera(ownerHouse.id);
    }
    setActiveBranchId(focusedBranchId);
    setActiveSubIndex(
      typeof focusedSubBranchIndex === "number" ? focusedSubBranchIndex : null
    );
  }, [focusedBranchId, focusedSubBranchIndex, houses]);

  const visibleHouses = useMemo(() => {
    if (selectedHouse === "all") return houses;
    return houses.filter((h) => h.id === selectedHouse);
  }, [houses, selectedHouse]);

  // Deterministic bottom-up non-overlapping Left-to-Right 5-column layout
  const layout = useMemo(() => {
    const houseNodes: PositionedNode<MaternalHouse>[] = [];
    const houseBoxes: Record<HouseId, RectBox> = {} as Record<HouseId, RectBox>;
    const branchNodes: PositionedNode<GenealogyBranch>[] = [];
    const subNodes: PositionedNode<{
      branch: GenealogyBranch;
      sub: GenealogySubBranch;
    }>[] = [];
    const leafNodes: PositionedNode<{
      branch: GenealogyBranch;
      sub: GenealogySubBranch;
      member: GenealogyDescendant;
    }>[] = [];
    const edges: TreeEdge[] = [];

    let cursorY = TOP_PAD;
    let maxRightX = X_HOUSE + HOUSE_W / 2 + 120;

    for (const house of visibleHouses) {
      const isHouseExpanded = showAllHouses || activeHouseId === house.id;
      const houseStartY = cursorY;

      if (!isHouseExpanded) {
        const hy = cursorY + HOUSE_H / 2;
        houseNodes.push({ x: X_HOUSE, y: hy, data: house });
        houseBoxes[house.id] = {
          minX: X_PROG - PROG_W / 2,
          maxX: X_HOUSE + HOUSE_W / 2,
          minY: cursorY,
          maxY: cursorY + HOUSE_H,
        };
        cursorY += HOUSE_H + HOUSE_BLOCK_GAP;
        continue;
      }

      // Compute vertical slots for every branch in this expanded House
      let branchCursorY = cursorY;
      const branchCentersY: number[] = [];
      let houseMaxX = X_BRANCH + BRANCH_W / 2;

      for (const branch of house.branches) {
        const isBranchExpanded = activeBranchId === branch.id;

        if (!isBranchExpanded || branch.subBranches.length === 0) {
          const by = branchCursorY + BRANCH_H / 2;
          branchNodes.push({ x: X_BRANCH, y: by, data: branch });
          branchCentersY.push(by);
          branchCursorY += BRANCH_H + BRANCH_GAP;
          continue;
        }

        // Branch is expanded -> compute Column 4 (Gen 3) and optional Column 5 (Gen 4)
        houseMaxX = Math.max(houseMaxX, X_SUB + SUB_W / 2);
        const branchBlockStartY = branchCursorY;
        let subCursorY = branchCursorY;
        const subCentersY: number[] = [];

        for (const sub of branch.subBranches) {
          const isSubExpanded =
            activeSubIndex === sub.index && sub.members.length > 0;

          if (!isSubExpanded) {
            const sy = subCursorY + SUB_H / 2;
            subNodes.push({ x: X_SUB, y: sy, data: { branch, sub } });
            subCentersY.push(sy);
            subCursorY += SUB_H + SUB_GAP;
            continue;
          }

          // Sub-branch is expanded -> place Gen 4 Great-Grandchildren in Column 5
          houseMaxX = Math.max(houseMaxX, X_LEAF + LEAF_W / 2);
          const leafBlockStartY = subCursorY;
          let leafCursorY = subCursorY;
          const leafCentersY: number[] = [];

          for (const member of sub.members) {
            const ly = leafCursorY + LEAF_H / 2;
            leafNodes.push({
              x: X_LEAF,
              y: ly,
              data: { branch, sub, member },
            });
            leafCentersY.push(ly);
            leafCursorY += LEAF_H + LEAF_GAP;
          }

          const leafBlockHeight = Math.max(
            SUB_H,
            leafCursorY - LEAF_GAP - leafBlockStartY
          );
          const sy =
            leafCentersY.length > 0
              ? (leafCentersY[0] + leafCentersY[leafCentersY.length - 1]) / 2
              : leafBlockStartY + SUB_H / 2;

          subNodes.push({ x: X_SUB, y: sy, data: { branch, sub } });
          subCentersY.push(sy);

          for (let mIdx = 0; mIdx < leafCentersY.length; mIdx++) {
            edges.push({
              id: `e-leaf-${branch.id}-${sub.index}-${mIdx}`,
              x1: X_SUB + SUB_W / 2,
              y1: sy,
              x2: X_LEAF - LEAF_W / 2,
              y2: leafCentersY[mIdx],
              tier: "leaf",
              houseId: house.id,
              branchId: branch.id,
              subIndex: sub.index,
            });
          }

          subCursorY = leafBlockStartY + leafBlockHeight + SUB_GAP;
        }

        const subBlockHeight = Math.max(
          BRANCH_H,
          subCursorY - SUB_GAP - branchBlockStartY
        );
        const by =
          subCentersY.length > 0
            ? (subCentersY[0] + subCentersY[subCentersY.length - 1]) / 2
            : branchBlockStartY + BRANCH_H / 2;

        branchNodes.push({ x: X_BRANCH, y: by, data: branch });
        branchCentersY.push(by);

        for (let sIdx = 0; sIdx < subCentersY.length; sIdx++) {
          edges.push({
            id: `e-sub-${branch.id}-${sIdx}`,
            x1: X_BRANCH + BRANCH_W / 2,
            y1: by,
            x2: X_SUB - SUB_W / 2,
            y2: subCentersY[sIdx],
            tier: "sub",
            houseId: house.id,
            branchId: branch.id,
            subIndex: branch.subBranches[sIdx].index,
          });
        }

        branchCursorY = branchBlockStartY + subBlockHeight + BRANCH_GAP;
      }

      const houseBlockEndY = Math.max(
        houseStartY + HOUSE_H,
        branchCursorY - BRANCH_GAP
      );
      const hy =
        branchCentersY.length > 0
          ? (branchCentersY[0] + branchCentersY[branchCentersY.length - 1]) / 2
          : houseStartY + HOUSE_H / 2;

      houseNodes.push({ x: X_HOUSE, y: hy, data: house });

      house.branches.forEach((branch, bIdx) => {
        edges.push({
          id: `e-branch-${house.id}-${branch.id}`,
          x1: X_HOUSE + HOUSE_W / 2,
          y1: hy,
          x2: X_BRANCH - BRANCH_W / 2,
          y2: branchCentersY[bIdx],
          tier: "secondary",
          houseId: house.id,
          branchId: branch.id,
        });
      });

      houseBoxes[house.id] = {
        minX: X_PROG - PROG_W / 2,
        maxX: houseMaxX,
        minY: houseStartY,
        maxY: houseBlockEndY,
      };

      maxRightX = Math.max(maxRightX, houseMaxX + 120);
      cursorY = houseBlockEndY + HOUSE_BLOCK_GAP;
    }

    const progenitorY =
      houseNodes.length > 0
        ? (houseNodes[0].y + houseNodes[houseNodes.length - 1].y) / 2
        : TOP_PAD + PROG_H / 2;

    for (const hNode of houseNodes) {
      edges.push({
        id: `e-prog-${hNode.data.id}`,
        x1: X_PROG + PROG_W / 2,
        y1: progenitorY,
        x2: X_HOUSE - HOUSE_W / 2,
        y2: hNode.y,
        tier: "primary",
        houseId: hNode.data.id,
      });
    }

    const totalWidth = Math.max(maxRightX, 1140);
    const totalHeight = Math.max(cursorY + 80, 560);

    return {
      totalWidth,
      totalHeight,
      progenitorY,
      houseNodes,
      houseBoxes,
      branchNodes,
      subNodes,
      leafNodes,
      edges,
    };
  }, [visibleHouses, activeHouseId, showAllHouses, activeBranchId, activeSubIndex]);

  // Fixed viewport-centered / cursor-anchored zoom helper (NEVER jumps to top-left 0,0!)
  const zoomAroundLocalPoint = useCallback(
    (nextZoom: number, localX: number, localY: number, animate: boolean) => {
      const clamped = Number(
        Math.min(Math.max(nextZoom, 0.38), 1.65).toFixed(2)
      );
      const curZoom = zoomRef.current;
      const curPan = panRef.current;
      const worldX = (localX - curPan.x) / curZoom;
      const worldY = (localY - curPan.y) / curZoom;

      setIsGliding(animate);
      setZoom(clamped);
      setPan({
        x: localX - worldX * clamped,
        y: localY - worldY * clamped,
      });
    },
    []
  );

  // Smoothly frame a world bounding box inside the viewport at comfortable readable scale
  const frameBox = useCallback(
    (
      box: RectBox,
      options?: { minZoom?: number; maxZoom?: number; animate?: boolean }
    ) => {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const padX = rect.width < 640 ? 28 : 64;
      const padTop = 76;
      const padBottom = rect.width < 640 ? 116 : 84;

      const availW = Math.max(rect.width - padX * 2, 200);
      const availH = Math.max(rect.height - padTop - padBottom, 200);

      const boxW = Math.max(box.maxX - box.minX, 260);
      const boxH = Math.max(box.maxY - box.minY, 180);

      const fitScale = Math.min(availW / boxW, availH / boxH);
      const minZ = options?.minZoom ?? (rect.width < 640 ? 0.56 : 0.72);
      const maxZ = options?.maxZoom ?? 1.02;
      const nextZoom = Number(
        Math.min(Math.max(fitScale, minZ), maxZ).toFixed(2)
      );

      const centerX = (box.minX + box.maxX) / 2;
      const centerY = (box.minY + box.maxY) / 2;
      const viewCenterX = rect.width / 2;
      const viewCenterY = padTop + availH / 2;

      setIsGliding(options?.animate ?? true);
      setZoom(nextZoom);
      setPan({
        x: viewCenterX - centerX * nextZoom,
        y: viewCenterY - centerY * nextZoom,
      });
    },
    []
  );

  // Smart Auto-Glide whenever the active column / house / branch / sub-branch changes
  useEffect(() => {
    if (isMobile && !isFullscreen) return;
    const raf = requestAnimationFrame(() => {
      // Column 5 (Gen 4 Great-Grandchildren) is open -> frame Branch + Gen 3 + Gen 4 cleanly!
      if (activeBranchId && activeSubIndex !== null && layout.leafNodes.length > 0) {
        const minY = Math.min(...layout.leafNodes.map((n) => n.y - LEAF_H / 2));
        const maxY = Math.max(...layout.leafNodes.map((n) => n.y + LEAF_H / 2));
        frameBox(
          {
            minX: X_BRANCH - BRANCH_W / 2,
            maxX: X_LEAF + LEAF_W / 2,
            minY: minY - 24,
            maxY: maxY + 24,
          },
          { minZoom: 0.78, maxZoom: 1.02, animate: true }
        );
        return;
      }

      // Column 4 (Gen 3 Secondary Heads) is open -> frame House + Branch + Gen 3 cleanly!
      if (activeBranchId && layout.subNodes.length > 0) {
        const minY = Math.min(...layout.subNodes.map((n) => n.y - SUB_H / 2));
        const maxY = Math.max(...layout.subNodes.map((n) => n.y + SUB_H / 2));
        frameBox(
          {
            minX: X_HOUSE - HOUSE_W / 2,
            maxX: X_SUB + SUB_W / 2,
            minY: minY - 24,
            maxY: maxY + 24,
          },
          { minZoom: 0.78, maxZoom: 1.02, animate: true }
        );
        return;
      }

      // Panoramic "Show All 16" mode -> fit full tree
      if (showAllHouses) {
        frameBox(
          {
            minX: X_PROG - PROG_W / 2,
            maxX: X_BRANCH + BRANCH_W / 2,
            minY: TOP_PAD,
            maxY: layout.totalHeight - 60,
          },
          { minZoom: 0.42, maxZoom: 0.92, animate: true }
        );
        return;
      }

      // Default Smart Focus mode -> frame Progenitor + Houses + Active House's Primary Branches at ~95-100% scale!
      const hBox = layout.houseBoxes[activeHouseId];
      if (hBox) {
        frameBox(
          {
            minX: X_PROG - PROG_W / 2,
            maxX: X_BRANCH + BRANCH_W / 2,
            minY: Math.min(hBox.minY, layout.progenitorY - PROG_H / 2),
            maxY: Math.max(hBox.maxY, layout.progenitorY + PROG_H / 2),
          },
          { minZoom: 0.76, maxZoom: 1.02, animate: true }
        );
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [
    isMobile,
    isFullscreen,
    activeHouseId,
    showAllHouses,
    activeBranchId,
    activeSubIndex,
    layout,
    frameBox,
  ]);

  const handleCameraDockClick = (target: CameraTarget) => {
    setActiveCamera(target);

    if (target === "fit") {
      setActiveBranchId(null);
      setActiveSubIndex(null);
      frameBox(
        {
          minX: X_PROG - PROG_W / 2,
          maxX:
            layout.leafNodes.length > 0
              ? X_LEAF + LEAF_W / 2
              : layout.subNodes.length > 0
              ? X_SUB + SUB_W / 2
              : X_BRANCH + BRANCH_W / 2,
          minY: TOP_PAD,
          maxY: layout.totalHeight - 60,
        },
        { minZoom: 0.42, maxZoom: 1.0, animate: true }
      );
      return;
    }

    if (target === "progenitor") {
      setActiveBranchId(null);
      setActiveSubIndex(null);
      frameBox(
        {
          minX: X_PROG - PROG_W / 2,
          maxX: X_HOUSE + HOUSE_W / 2,
          minY: layout.progenitorY - 170,
          maxY: layout.progenitorY + 170,
        },
        { minZoom: 0.88, maxZoom: 1.04, animate: true }
      );
      return;
    }

    // House I / II / III clicked -> focus & expand that House!
    setShowAllHouses(false);
    setActiveHouseId(target);
    setActiveBranchId(null);
    setActiveSubIndex(null);
  };

  // Multi-touch pointer handlers (1-finger/mouse drag-pan + 2-finger midpoint pinch + double-tap zoom)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setIsGliding(false);

    if (pointersRef.current.size === 1) {
      const now = Date.now();
      const dt = now - lastTapRef.current.time;
      const dist = Math.hypot(
        e.clientX - lastTapRef.current.x,
        e.clientY - lastTapRef.current.y
      );
      if (dt < 300 && dist < 34) {
        lastTapRef.current = { time: 0, x: 0, y: 0 };
        const el = viewportRef.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          const targetZoom = zoomRef.current < 1.05 ? 1.2 : 0.92;
          zoomAroundLocalPoint(
            targetZoom,
            e.clientX - rect.left,
            e.clientY - rect.top,
            true
          );
        }
        return;
      }
      lastTapRef.current = { time: now, x: e.clientX, y: e.clientY };

      setDragging(true);
      panOriginRef.current = {
        x: e.clientX,
        y: e.clientY,
        panX: panRef.current.x,
        panY: panRef.current.y,
      };
      pinchRef.current = null;
    } else if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchRef.current = {
        distance: Math.max(dist, 1),
        midX: (pts[0].x + pts[1].x) / 2,
        midY: (pts[0].y + pts[1].y) / 2,
        zoom: zoomRef.current,
        panX: panRef.current.x,
        panY: panRef.current.y,
      };
      setDragging(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const newDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const newMidX = (pts[0].x + pts[1].x) / 2;
      const newMidY = (pts[0].y + pts[1].y) / 2;
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();

      const scaleFactor = newDist / pinchRef.current.distance;
      const nextZoom = Number(
        Math.min(
          Math.max(pinchRef.current.zoom * scaleFactor, 0.38),
          1.65
        ).toFixed(2)
      );

      const origLocalX = pinchRef.current.midX - rect.left;
      const origLocalY = pinchRef.current.midY - rect.top;
      const worldX =
        (origLocalX - pinchRef.current.panX) / pinchRef.current.zoom;
      const worldY =
        (origLocalY - pinchRef.current.panY) / pinchRef.current.zoom;

      const curLocalX = newMidX - rect.left;
      const curLocalY = newMidY - rect.top;

      setZoom(nextZoom);
      setPan({
        x: curLocalX - worldX * nextZoom,
        y: curLocalY - worldY * nextZoom,
      });
      return;
    }

    if (pointersRef.current.size === 1 && dragging) {
      const dx = e.clientX - panOriginRef.current.x;
      const dy = e.clientY - panOriginRef.current.y;
      setPan({
        x: panOriginRef.current.panX + dx,
        y: panOriginRef.current.panY + dy,
      });
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size === 0) {
      setDragging(false);
      pinchRef.current = null;
    } else if (pointersRef.current.size === 1) {
      const remaining = Array.from(pointersRef.current.values())[0];
      panOriginRef.current = {
        x: remaining.x,
        y: remaining.y,
        panX: panRef.current.x,
        panY: panRef.current.y,
      };
      pinchRef.current = null;
    }
  };

  // No scroll-trap inline (only Ctrl/Cmd+Wheel); free direct wheel zoom in Fullscreen!
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!isFullscreen && !e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const delta = e.deltaY < 0 ? 0.12 : -0.12;
    zoomAroundLocalPoint(
      zoomRef.current + delta,
      e.clientX - rect.left,
      e.clientY - rect.top,
      false
    );
  };

  // Keyboard arrow-key panning & centered +/- zoom when canvas has focus
  const handleCanvasKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 90;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setIsGliding(true);
      setPan((p) => ({ x: p.x + step, y: p.y }));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setIsGliding(true);
      setPan((p) => ({ x: p.x - step, y: p.y }));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIsGliding(true);
      setPan((p) => ({ x: p.x, y: p.y + step }));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsGliding(true);
      setPan((p) => ({ x: p.x, y: p.y - step }));
    } else if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      const rect = viewportRef.current?.getBoundingClientRect();
      if (rect) {
        zoomAroundLocalPoint(
          zoomRef.current + 0.16,
          rect.width / 2,
          rect.height / 2,
          true
        );
      }
    } else if (e.key === "-") {
      e.preventDefault();
      const rect = viewportRef.current?.getBoundingClientRect();
      if (rect) {
        zoomAroundLocalPoint(
          zoomRef.current - 0.16,
          rect.width / 2,
          rect.height / 2,
          true
        );
      }
    }
  };

  const handleZoomButton = (delta: number) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    zoomAroundLocalPoint(
      zoomRef.current + delta,
      rect.width / 2,
      rect.height / 2,
      true
    );
  };

  // Active-Lineage Golden Trail resolution
  const trailBranchId = hoveredBranchId || activeBranchId;
  const trailHouseId: HouseId | null = useMemo(() => {
    if (!trailBranchId) return null;
    return (
      layout.branchNodes.find((b) => b.data.id === trailBranchId)?.data
        .houseId || null
    );
  }, [trailBranchId, layout.branchNodes]);

  const activeBranchObj = useMemo(() => {
    if (!activeBranchId) return null;
    return (
      layout.branchNodes.find((b) => b.data.id === activeBranchId)?.data || null
    );
  }, [activeBranchId, layout.branchNodes]);

  // Mobile (< 768px) inline -> dedicated 1x Vertical Interactive Branching Tree
  if (mounted && isMobile && !isFullscreen) {
    return (
      <MobileVerticalTree
        progenitor={progenitor}
        houses={houses}
        selectedHouse={selectedHouse}
        focusedBranchId={focusedBranchId}
        focusedSubBranchIndex={focusedSubBranchIndex}
        onOpenBranch={onOpenBranch}
        onOpenFullscreenMap={() => setIsFullscreen(true)}
      />
    );
  }

  const spatialCanvasContent = (
    <div
      ref={viewportRef}
      tabIndex={0}
      className={`ft-canvas-viewport ${
        isFullscreen ? "ft-canvas-viewport--fullscreen" : ""
      } ${dragging ? "is-dragging" : ""}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      onWheel={handleWheel}
      onKeyDown={handleCanvasKeyDown}
    >
      {/* Top-Left HUD: Show All 16 Toggle + Concise Ergonomic Hint */}
      <div className="ft-canvas-hud ft-canvas-hud--tl">
        <button
          type="button"
          className={`ft-canvas-hud-btn ${
            showAllHouses ? "ft-canvas-hud-btn--gold" : ""
          }`}
          onClick={() => {
            setShowAllHouses((prev) => !prev);
            setActiveBranchId(null);
            setActiveSubIndex(null);
          }}
        >
          {showAllHouses ? "Focus One House" : "Show All 16"}
        </button>
        <span className="ft-canvas-hint">
          {isFullscreen
            ? "Click any card to branch right · Scroll to zoom · Drag to pan"
            : "Click any card to branch right · Drag to pan · Fullscreen for wheel zoom"}
        </span>
      </div>

      {/* Top-Right HUD: Quick Dossier for Active Branch + Fullscreen Toggle */}
      <div className="ft-canvas-hud ft-canvas-hud--tr">
        {activeBranchObj && (
          <button
            type="button"
            className="ft-canvas-hud-btn ft-canvas-hud-btn--gold"
            onClick={() =>
              onOpenBranch(activeBranchObj, activeSubIndex ?? undefined)
            }
          >
            <span>Open Dossier</span>
            <ArrowRightIcon size={14} />
          </button>
        )}

        <button
          type="button"
          className="ft-canvas-hud-btn"
          onClick={() => setIsFullscreen((prev) => !prev)}
          aria-label={
            isFullscreen
              ? "Exit fullscreen spatial tree"
              : "Open fullscreen spatial tree"
          }
        >
          {isFullscreen ? (
            <>
              <ExitFullscreenIcon size={15} />
              <span>Exit Fullscreen</span>
            </>
          ) : (
            <>
              <ExpandFullscreenIcon size={15} />
              <span>Fullscreen</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom-Left Guided House Camera Dock */}
      <div
        className="ft-camera-dock"
        role="toolbar"
        aria-label="Focus maternal house on tree"
      >
        <button
          type="button"
          className={`ft-camera-pill ${
            activeCamera === "progenitor" ? "is-active" : ""
          }`}
          onClick={() => handleCameraDockClick("progenitor")}
        >
          Pa Sanni
        </button>
        {visibleHouses.map((h) => (
          <button
            key={h.id}
            type="button"
            className={`ft-camera-pill ${
              !showAllHouses && activeHouseId === h.id && activeCamera !== "progenitor"
                ? "is-active"
                : ""
            }`}
            onClick={() => handleCameraDockClick(h.id)}
          >
            House {h.roman}
          </button>
        ))}
        <button
          type="button"
          className={`ft-camera-pill ${
            activeCamera === "fit" ? "is-active" : ""
          }`}
          onClick={() => handleCameraDockClick("fit")}
        >
          Fit All
        </button>
      </div>

      {/* Bottom-Right Viewport-Centered Zoom Controls */}
      <div
        className="ft-canvas-hud ft-canvas-hud--br"
        role="toolbar"
        aria-label="Tree zoom controls"
      >
        <button
          type="button"
          className="ft-canvas-icon-btn"
          onClick={() => handleZoomButton(-0.16)}
          aria-label="Zoom out"
          title="Zoom out"
        >
          <ZoomOutIcon size={16} />
        </button>
        <span className="ft-canvas-zoom-readout">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          className="ft-canvas-icon-btn"
          onClick={() => handleZoomButton(0.16)}
          aria-label="Zoom in"
          title="Zoom in"
        >
          <ZoomInIcon size={16} />
        </button>
        <button
          type="button"
          className="ft-canvas-icon-btn"
          onClick={() => handleCameraDockClick("fit")}
          aria-label="Fit entire tree to view"
          title="Fit to view"
        >
          <FitViewIcon size={16} />
        </button>
      </div>

      {/* Transformed Spatial Plane */}
      <div
        className={`ft-canvas-stage ${isGliding ? "is-gliding" : ""}`}
        style={{
          width: `${layout.totalWidth}px`,
          height: `${layout.totalHeight}px`,
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
        }}
      >
        {/* Horizontal SVG Cubic Bezier S-Curves */}
        <svg
          className="ft-canvas-edges"
          width={layout.totalWidth}
          height={layout.totalHeight}
          aria-hidden="true"
        >
          {layout.edges.map((edge) => {
            const midX = (edge.x1 + edge.x2) / 2;
            const d = `M ${edge.x1} ${edge.y1} C ${midX} ${edge.y1}, ${midX} ${edge.y2}, ${edge.x2} ${edge.y2}`;

            let trailClass = "";
            if (trailBranchId && trailHouseId) {
              const isLit =
                (edge.tier === "primary" && edge.houseId === trailHouseId) ||
                (edge.tier === "secondary" && edge.branchId === trailBranchId) ||
                (edge.tier === "sub" &&
                  edge.branchId === trailBranchId &&
                  (activeSubIndex === null || edge.subIndex === activeSubIndex)) ||
                (edge.tier === "leaf" &&
                  edge.branchId === trailBranchId &&
                  edge.subIndex === activeSubIndex);
              trailClass = isLit ? "is-trail-lit" : "is-trail-dim";
            }

            return (
              <path
                key={edge.id}
                d={d}
                className={`ft-tree-edge ft-tree-edge--${edge.tier} ${trailClass}`}
              />
            );
          })}
        </svg>

        {/* Column 1: Progenitor Node */}
        <button
          type="button"
          className={`ft-node ft-node--progenitor ${
            trailBranchId ? "is-trail-node" : ""
          }`}
          style={{
            left: `${X_PROG}px`,
            top: `${layout.progenitorY}px`,
            width: `${PROG_W}px`,
          }}
          onClick={() => handleCameraDockClick("progenitor")}
        >
          <PortraitFrame
            name={progenitor.displayName}
            image={progenitor.image}
            portraitKind={progenitor.portraitKind}
            monogram={progenitor.monogram}
            size="sm"
            theme="dark"
          />
          <div className="ft-node-text">
            <span className="ft-node-meta">{progenitor.years}</span>
            <strong className="ft-node-title">{progenitor.displayName}</strong>
            <span className="ft-node-sub">Progenitor &middot; 16 Branches</span>
          </div>
        </button>

        {/* Column 2: 3 Maternal House Nodes */}
        {layout.houseNodes.map((hNode) => {
          const isHouseOpen = showAllHouses || activeHouseId === hNode.data.id;
          const trailClass =
            trailHouseId !== null
              ? hNode.data.id === trailHouseId
                ? "is-trail-node"
                : "is-trail-dim"
              : "";

          return (
            <button
              key={hNode.data.id}
              type="button"
              className={`ft-node ft-node--house ${
                isHouseOpen ? "is-expanded" : ""
              } ${trailClass}`}
              style={{
                left: `${hNode.x}px`,
                top: `${hNode.y}px`,
                width: `${HOUSE_W}px`,
              }}
              aria-expanded={isHouseOpen}
              onClick={() => {
                setShowAllHouses(false);
                setActiveHouseId(hNode.data.id);
                setActiveBranchId(null);
                setActiveSubIndex(null);
                setActiveCamera(hNode.data.id);
              }}
            >
              <PortraitFrame
                name={hNode.data.displayName}
                image={hNode.data.image}
                portraitKind={hNode.data.portraitKind}
                monogram={hNode.data.monogram}
                size="xs"
                theme="dark"
              />
              <div className="ft-node-text">
                <span className="ft-node-meta">
                  House {hNode.data.roman} &middot;{" "}
                  {hNode.data.branchRangeLabel}
                </span>
                <strong className="ft-node-title">
                  {hNode.data.displayName}
                </strong>
                <span className="ft-node-sub">
                  {hNode.data.totalDescendants} documented members
                </span>
              </div>
              <ChevronRightSmallIcon
                size={15}
                className={`ft-node-chevron ${isHouseOpen ? "is-active" : ""}`}
              />
            </button>
          );
        })}

        {/* Column 3: Primary Branch Nodes */}
        {layout.branchNodes.map((bNode) => {
          const branch = bNode.data;
          const isExpanded = activeBranchId === branch.id;
          const isFocused = trailBranchId === branch.id;
          const trailClass =
            trailBranchId !== null
              ? isFocused
                ? "is-trail-node"
                : "is-trail-dim"
              : "";

          return (
            <div
              key={branch.id}
              className={`ft-node ft-node--branch-lr ${
                isExpanded ? "is-expanded" : ""
              } ${isFocused ? "is-focused" : ""} ${trailClass}`}
              style={{
                left: `${bNode.x}px`,
                top: `${bNode.y}px`,
                width: `${BRANCH_W}px`,
              }}
              onMouseEnter={() => setHoveredBranchId(branch.id)}
              onMouseLeave={() => setHoveredBranchId(null)}
            >
              <button
                type="button"
                className="ft-node-branch-main"
                aria-expanded={isExpanded}
                onClick={() => {
                  if (isExpanded) {
                    setActiveBranchId(null);
                    setActiveSubIndex(null);
                  } else {
                    setActiveBranchId(branch.id);
                    setActiveSubIndex(null);
                  }
                }}
              >
                <PortraitFrame
                  name={branch.displayName}
                  image={branch.image}
                  portraitKind={branch.portraitKind}
                  monogram={branch.monogram}
                  size="xs"
                  theme="dark"
                />
                <div className="ft-node-text">
                  <span className="ft-node-meta">
                    Branch {branch.paddedOrder} &middot;{" "}
                    {branch.subBranches.length} heads
                  </span>
                  <strong className="ft-node-title">{branch.displayName}</strong>
                  <span className="ft-node-sub">
                    {branch.totalDescendants} descendants
                  </span>
                </div>
                <ChevronRightSmallIcon
                  size={15}
                  className={`ft-node-chevron ${isExpanded ? "is-active" : ""}`}
                />
              </button>

              <button
                type="button"
                className="ft-node-dossier-pill"
                onClick={() => onOpenBranch(branch)}
                title={`Open full archival dossier for ${branch.displayName}`}
                aria-label={`Open full archival dossier for ${branch.displayName}`}
              >
                <span>Dossier</span>
              </button>
            </div>
          );
        })}

        {/* Column 4: Gen 3 Secondary Head Nodes */}
        {layout.subNodes.map((sNode) => {
          const { branch, sub } = sNode.data;
          const isSubOpen =
            activeBranchId === branch.id && activeSubIndex === sub.index;
          const hasChildren = sub.members.length > 0;
          const trailClass =
            activeSubIndex !== null && !isSubOpen ? "is-trail-dim" : "is-trail-node";

          return (
            <button
              key={`${branch.id}-sub-${sub.index}`}
              type="button"
              className={`ft-node ft-node--sub-lr ${
                isSubOpen ? "is-expanded" : ""
              } ${trailClass}`}
              style={{
                left: `${sNode.x}px`,
                top: `${sNode.y}px`,
                width: `${SUB_W}px`,
              }}
              aria-expanded={hasChildren ? isSubOpen : undefined}
              onClick={() => {
                if (!hasChildren) {
                  onOpenBranch(branch, sub.index);
                  return;
                }
                setActiveSubIndex(isSubOpen ? null : sub.index);
              }}
            >
              <span className="ft-node-sub-roman">{sub.roman}.</span>
              <div className="ft-node-text">
                <strong className="ft-node-sub-title">{sub.displayName}</strong>
                <span className="ft-node-sub">
                  {hasChildren
                    ? `${sub.members.length} ${
                        sub.members.length === 1 ? "descendant" : "descendants"
                      }`
                    : "Recorded head · Open dossier"}
                </span>
              </div>
              <ChevronRightSmallIcon
                size={14}
                className={`ft-node-chevron ${isSubOpen ? "is-active" : ""}`}
              />
            </button>
          );
        })}

        {/* Column 5: Gen 4 Great-Grandchildren Leaf Nodes */}
        {layout.leafNodes.map((lNode) => {
          const { branch, sub, member } = lNode.data;
          const isMemberFocused =
            focusedBranchId === branch.id &&
            focusedSubBranchIndex === sub.index &&
            focusedMemberIndex === member.index;

          return (
            <button
              key={`${branch.id}-sub-${sub.index}-leaf-${member.index}`}
              type="button"
              className={`ft-node ft-node--leaf ${
                isMemberFocused ? "is-focused" : ""
              }`}
              style={{
                left: `${lNode.x}px`,
                top: `${lNode.y}px`,
                width: `${LEAF_W}px`,
              }}
              onClick={() => onOpenBranch(branch, sub.index)}
            >
              <span className="ft-node-leaf-letter">{member.letter}.</span>
              <span className="ft-node-leaf-name">{member.displayName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  if (mounted && isFullscreen) {
    return createPortal(
      <div
        className="ft-canvas-fullscreen-portal"
        role="dialog"
        aria-modal="true"
        aria-label="Fullscreen Interactive Family Tree"
      >
        {spatialCanvasContent}
      </div>,
      document.body
    );
  }

  return (
    <section
      id="ft-interactive-tree-section"
      className="ft-canvas-shell"
      aria-label="Interactive Left-to-Right Family Tree"
    >
      {spatialCanvasContent}
    </section>
  );
}
