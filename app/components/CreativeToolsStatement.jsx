"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CANVAS_INITIAL_LAYOUT } from "../canvasLayout";
import {
  clampPositionInViewport,
  useKeepInViewport,
} from "../canvasViewport";

const DEFAULT_WIDTH = 654;
const MIN_WIDTH = 160;
const MAX_WIDTH = 1400;

const HANDLE_SIZE = 8;
const HANDLE_OFFSET = HANDLE_SIZE / 2;

const STATEMENT =
  "Come shape the next creative tools together. We bring high-end taste, deep customer empathy, and system-level thinking to build brands that feel true, distinctive, and built to scale.";

function measureTextHeight(textEl, width) {
  if (!textEl) return 0;
  textEl.style.width = `${width}px`;
  return textEl.offsetHeight;
}

export default function CreativeToolsStatement({ onSelectionChange }) {
  const rootRef = useRef(null);
  const textRef = useRef(null);
  const [selected, setSelected] = useState(false);
  const [position, setPosition] = useState(
    CANVAS_INITIAL_LAYOUT.creativeToolsStatement,
  );
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  const [height, setHeight] = useState(0);

  const interactionRef = useRef(null);
  const positionRef = useRef(position);
  const widthRef = useRef(width);
  const heightRef = useRef(height);

  useEffect(() => {
    positionRef.current = position;
    widthRef.current = width;
    heightRef.current = height;
  }, [position, width, height]);

  const syncHeightFromWidth = useCallback((nextWidth) => {
    const nextHeight = measureTextHeight(textRef.current, nextWidth);
    setHeight(nextHeight);
    return nextHeight;
  }, []);

  useLayoutEffect(() => {
    syncHeightFromWidth(width);
  }, [width, syncHeightFromWidth]);

  useEffect(() => {
    onSelectionChange?.(selected);
  }, [selected, onSelectionChange]);

  const clampWidth = (value) =>
    Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, value));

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
    const currentWidth = widthRef.current;
    const currentHeight = heightRef.current;
    const anchor = {
      nw: { x: x + currentWidth, y: y + currentHeight },
      ne: { x, y: y + currentHeight },
      se: { x, y },
      sw: { x: x + currentWidth, y },
    }[corner];

    interactionRef.current = {
      type: "resize",
      corner,
      anchorX: anchor.x,
      anchorY: anchor.y,
      startX: e.clientX,
      startWidth: currentWidth,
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
            widthRef.current,
          ),
        );
        return;
      }

      const { corner, anchorX, anchorY } = interaction;

      const nextWidth = clampWidth(
        corner === "se" || corner === "ne"
          ? e.clientX - anchorX
          : anchorX - e.clientX,
      );
      const nextHeight = measureTextHeight(textRef.current, nextWidth);

      const layout = {
        se: { x: anchorX, y: anchorY },
        sw: { x: anchorX - nextWidth, y: anchorY },
        ne: { x: positionRef.current.x, y: anchorY - nextHeight },
        nw: { x: anchorX - nextWidth, y: anchorY - nextHeight },
      }[corner];

      setWidth(nextWidth);
      setHeight(nextHeight);
      if (layout) {
        setPosition(
          clampPositionInViewport(layout.x, layout.y, nextWidth),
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

  useKeepInViewport(position, setPosition, width);

  const handles = [
    { id: "nw", left: -HANDLE_OFFSET, top: -HANDLE_OFFSET, cursor: "nwse-resize" },
    {
      id: "ne",
      left: width - HANDLE_OFFSET,
      top: -HANDLE_OFFSET,
      cursor: "nesw-resize",
    },
    {
      id: "sw",
      left: -HANDLE_OFFSET,
      top: height - HANDLE_OFFSET,
      cursor: "nesw-resize",
    },
    {
      id: "se",
      left: width - HANDLE_OFFSET,
      top: height - HANDLE_OFFSET,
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
        width,
        height: height || undefined,
        zIndex: selected ? 20 : 10,
      }}
      onPointerDown={onBodyPointerDown}
    >
      <div
        data-node-id="744:71698"
        className="pointer-events-none relative z-0"
        style={{ width, height: height || undefined }}
      >
        <p
          ref={textRef}
          className="break-words text-pretty text-[32px] font-normal leading-none tracking-[-1.28px] text-black"
          style={{
            width,
            fontFamily:
              "var(--font-primary, 'Figma Sans VF', ui-sans-serif, system-ui, sans-serif)",
            fontVariationSettings: '"wdth" 100',
          }}
        >
          {STATEMENT}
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