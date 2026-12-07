"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  CloseStrokeIcon,
  FitViewIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "./FamilyIcons";

interface HistoricalChartLightboxProps {
  open: boolean;
  onClose: () => void;
}

const ZOOM_STEPS = [1, 1.65, 2.35];

export default function HistoricalChartLightbox({
  open,
  onClose,
}: HistoricalChartLightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [zoomIdx, setZoomIdx] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      setZoomIdx(0);
      setPan({ x: 0, y: 0 });
      return;
    }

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
  }, [open, onClose]);

  if (!mounted || !open) return null;

  const scale = ZOOM_STEPS[zoomIdx];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    setDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || scale <= 1) return;
    setPan({
      x: dragStart.current.panX + (e.clientX - dragStart.current.x),
      y: dragStart.current.panY + (e.clientY - dragStart.current.y),
    });
  };

  const handlePointerUp = () => setDragging(false);

  const handleZoomOut = () => {
    const next = Math.max(0, zoomIdx - 1);
    setZoomIdx(next);
    if (next === 0) setPan({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setZoomIdx((prev) => Math.min(ZOOM_STEPS.length - 1, prev + 1));
  };

  const handleReset = () => {
    setZoomIdx(0);
    setPan({ x: 0, y: 0 });
  };

  return createPortal(
    <div
      className="ft-lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ft-chart-lightbox-title"
    >
      <div
        className="ft-lightbox-shell"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="ft-lightbox-bar">
          <div>
            <h2 id="ft-chart-lightbox-title" className="ft-lightbox-title">
              Pa Sanni Abioye Historical 16-Branch Portrait Chart
            </h2>
            <p className="ft-lightbox-sub">
              Archival family poster &middot;{" "}
              {scale > 1
                ? "Drag image to pan around portraits"
                : "Use zoom controls to inspect individual portraits"}
            </p>
          </div>

          <div className="ft-lightbox-controls">
            <button
              type="button"
              className="ft-canvas-icon-btn"
              onClick={handleZoomOut}
              disabled={zoomIdx === 0}
              aria-label="Zoom out chart"
            >
              <ZoomOutIcon size={16} />
            </button>
            <span className="ft-canvas-zoom-readout">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              className="ft-canvas-icon-btn"
              onClick={handleZoomIn}
              disabled={zoomIdx === ZOOM_STEPS.length - 1}
              aria-label="Zoom in chart"
            >
              <ZoomInIcon size={16} />
            </button>
            <button
              type="button"
              className="ft-canvas-icon-btn"
              onClick={handleReset}
              aria-label="Reset chart zoom"
            >
              <FitViewIcon size={16} />
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="ft-drawer-close"
              onClick={onClose}
              aria-label="Close historical chart"
            >
              <CloseStrokeIcon size={18} />
            </button>
          </div>
        </header>

        <div
          className={`ft-lightbox-stage ${scale > 1 ? "is-zoomed" : ""} ${
            dragging ? "is-dragging" : ""
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div
            className="ft-lightbox-canvas"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
            }}
          >
            <Image
              src="/assets/images/Pa sanni tree_LE_photos_v2_faces_x2.jpg"
              alt="Historical Pa Sanni Abioye Family Tree 16-branch portrait chart"
              width={1600}
              height={950}
              className="ft-lightbox-img"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
