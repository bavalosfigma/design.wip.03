"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CANVAS_INITIAL_LAYOUT } from "../canvasLayout";
import {
  clampPositionInViewport,
  useKeepInViewport,
} from "../canvasViewport";

const BASE_WIDTH = 687;
const BASE_HEIGHT = 265;
const MIN_SCALE = 0.25;
const MAX_SCALE = 3;

const HANDLE_SIZE = 8;
const HANDLE_OFFSET = HANDLE_SIZE / 2;

export default function IntroArticle({ onSelectionChange }) {
  const rootRef = useRef(null);
  const [selected, setSelected] = useState(false);
  const [position, setPosition] = useState(CANVAS_INITIAL_LAYOUT.introArticle);
  const [scale, setScale] = useState(1);

  const interactionRef = useRef(null);
  const positionRef = useRef(position);
  const scaleRef = useRef(scale);

  useEffect(() => {
    positionRef.current = position;
    scaleRef.current = scale;
  }, [position, scale]);

  useEffect(() => {
    onSelectionChange?.(selected);
  }, [selected, onSelectionChange]);

  const clampScale = (value) =>
    Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));

  const onBodyPointerDown = useCallback((e) => {
    e.stopPropagation();
    setSelected(true);
    if (e.target.dataset.resizeHandle) return;
    const { x, y } = positionRef.current;
    interactionRef.current = {
      type: "drag",
      startX: e.clientX,
      startY: e.clientY,
      originX: x,
      originY: y,
    };
  }, []);

  const onHandlePointerDown = useCallback((e) => {
    e.stopPropagation();
    setSelected(true);
    const corner = e.currentTarget.dataset.resizeHandle;
    if (!corner) return;

    const { x, y } = positionRef.current;
    const currentScale = scaleRef.current;
    const scaledW = BASE_WIDTH * currentScale;
    const scaledH = BASE_HEIGHT * currentScale;
    const anchor = {
      nw: { x: x + scaledW, y: y + scaledH },
      ne: { x, y: y + scaledH },
      se: { x, y },
      sw: { x: x + scaledW, y },
    }[corner];

    interactionRef.current = {
      type: "resize",
      corner,
      anchorX: anchor.x,
      anchorY: anchor.y,
      startDist: Math.hypot(e.clientX - anchor.x, e.clientY - anchor.y),
      startScale: currentScale,
    };
  }, []);

  useEffect(() => {
    const onPointerMove = (e) => {
      const interaction = interactionRef.current;
      if (!interaction) return;

      if (interaction.type === "drag") {
        const dx = e.clientX - interaction.startX;
        const dy = e.clientY - interaction.startY;
        setPosition(
          clampPositionInViewport(
            interaction.originX + dx,
            interaction.originY + dy,
            BASE_WIDTH * scaleRef.current,
          ),
        );
        return;
      }

      const { anchorX, anchorY, startDist, startScale } = interaction;
      const dist = Math.hypot(e.clientX - anchorX, e.clientY - anchorY);
      if (startDist < 1) return;

      const nextScale = clampScale((dist / startDist) * startScale);
      const scaledW = BASE_WIDTH * nextScale;
      const scaledH = BASE_HEIGHT * nextScale;

      const layout = {
        se: { x: anchorX, y: anchorY },
        sw: { x: anchorX - scaledW, y: anchorY },
        ne: { x: anchorX, y: anchorY - scaledH },
        nw: { x: anchorX - scaledW, y: anchorY - scaledH },
      }[interaction.corner];

      setScale(nextScale);
      if (layout) {
        setPosition(
          clampPositionInViewport(layout.x, layout.y, scaledW),
        );
      }
    };

    const onPointerUp = () => {
      interactionRef.current = null;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (rootRef.current?.contains(e.target)) return;
      setSelected(false);
    };

    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const scaledWidth = BASE_WIDTH * scale;
  const scaledHeight = BASE_HEIGHT * scale;

  useKeepInViewport(position, setPosition, scaledWidth);

  const handles = [
    { id: "nw", left: -HANDLE_OFFSET, top: -HANDLE_OFFSET, cursor: "nwse-resize" },
    {
      id: "ne",
      left: scaledWidth - HANDLE_OFFSET,
      top: -HANDLE_OFFSET,
      cursor: "nesw-resize",
    },
    {
      id: "sw",
      left: -HANDLE_OFFSET,
      top: scaledHeight - HANDLE_OFFSET,
      cursor: "nesw-resize",
    },
    {
      id: "se",
      left: scaledWidth - HANDLE_OFFSET,
      top: scaledHeight - HANDLE_OFFSET,
      cursor: "nwse-resize",
    },
  ];

  return (
    <div
      ref={rootRef}
      className="absolute touch-none select-none"
      style={{
        left: position.x,
        top: position.y,
        width: scaledWidth,
        height: scaledHeight,
        zIndex: selected ? 20 : 10,
      }}
      onPointerDown={onBodyPointerDown}
    >
      <div
        data-node-id="744:32957"
        data-name="Article"
        className="pointer-events-none relative z-0 origin-top-left overflow-hidden bg-[#fafd5d]"
        style={{
          width: BASE_WIDTH,
          height: BASE_HEIGHT,
          transform: `scale(${scale})`,
        }}
      >
        <p
          data-node-id="744:32959"
          className="absolute left-[24px] top-[21px] w-[647px] break-words text-pretty text-[56px] leading-none tracking-[-0.384px] text-black"
          style={{
            fontFamily:
              "var(--font-primary, 'Figma Sans VF', ui-sans-serif, system-ui, sans-serif)",
            fontVariationSettings: '"wdth" 100',
          }}
        >
          Welcome to the Figma Design department. This is our space that is
          design as work in progress.{" "}
        </p>
      </div>

      {selected && (
        <div
          className="pointer-events-none absolute inset-0 z-20 border border-solid border-[#0d99ff]"
          aria-hidden
        />
      )}

      {selected &&
        handles.map((handle) => (
          <div
            key={handle.id}
            data-resize-handle={handle.id}
            className="absolute z-30 border border-solid border-[#0d99ff] bg-white"
            style={{
              width: HANDLE_SIZE,
              height: HANDLE_SIZE,
              left: handle.left,
              top: handle.top,
              cursor: handle.cursor,
            }}
            onPointerDown={onHandlePointerDown}
          />
        ))}
    </div>
  );
}