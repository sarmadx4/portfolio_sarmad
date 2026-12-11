"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "./SmoothScrollProvider";

const MIN_THUMB_HEIGHT = 44;
const RAIL_VERTICAL_PADDING = 4;

export function CustomScrollbar() {
  const { lenis } = useSmoothScroll();
  const railRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const dragOffsetRef = useRef(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const syncThumb = useCallback(
    (progressOverride?: number) => {
      const rail = railRef.current;
      const thumb = thumbRef.current;
      if (!rail || !thumb) return;

      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const maxScroll = Math.max(docHeight - winHeight, 0);

      if (maxScroll <= 2) {
        setIsVisible(false);
        return;
      }

      setIsVisible(true);

      const railHeight = rail.clientHeight - RAIL_VERTICAL_PADDING * 2;
      const proportionalHeight = (winHeight / docHeight) * railHeight;
      const thumbHeight = Math.max(
        MIN_THUMB_HEIGHT,
        Math.min(railHeight, proportionalHeight)
      );
      const maxThumbTravel = Math.max(railHeight - thumbHeight, 0);

      const rawProgress =
        typeof progressOverride === "number"
          ? progressOverride
          : lenis
            ? lenis.progress
            : window.scrollY / maxScroll;

      const clampedProgress = Math.min(1, Math.max(0, rawProgress || 0));
      const y = RAIL_VERTICAL_PADDING + clampedProgress * maxThumbTravel;

      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translate3d(0, ${y}px, 0)`;
    },
    [lenis]
  );

  useEffect(() => {
    syncThumb();

    const handleLenisScroll = ({ progress }: { progress: number }) => {
      syncThumb(progress);
    };

    const handleResize = () => syncThumb();

    lenis?.on("scroll", handleLenisScroll);
    window.addEventListener("resize", handleResize);

    const resizeObserver = new ResizeObserver(() => {
      syncThumb();
    });
    resizeObserver.observe(document.documentElement);
    resizeObserver.observe(document.body);

    return () => {
      lenis?.off("scroll", handleLenisScroll);
      window.removeEventListener("resize", handleResize);
      resizeObserver.disconnect();
    };
  }, [lenis, syncThumb]);

  const scrollToClientY = useCallback(
    (clientY: number, immediate: boolean) => {
      const rail = railRef.current;
      const thumb = thumbRef.current;
      if (!rail || !thumb) return;

      const rect = rail.getBoundingClientRect();
      const railHeight = rect.height - RAIL_VERTICAL_PADDING * 2;
      const thumbHeight = thumb.offsetHeight;
      const maxThumbTravel = Math.max(railHeight - thumbHeight, 1);

      const pointerTop =
        clientY - rect.top - RAIL_VERTICAL_PADDING - dragOffsetRef.current;
      const ratio = Math.min(1, Math.max(0, pointerTop / maxThumbTravel));

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        0
      );
      const target = ratio * maxScroll;

      if (lenis) {
        lenis.scrollTo(target, { immediate });
      } else {
        window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
      }
    },
    [lenis]
  );

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (!draggingRef.current) return;
      event.preventDefault();
      scrollToClientY(event.clientY, true);
    };

    const handlePointerUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [scrollToClientY]);

  const handleRailPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const thumb = thumbRef.current;
    if (!thumb) return;

    const thumbRect = thumb.getBoundingClientRect();
    const clickedThumb =
      event.clientY >= thumbRect.top && event.clientY <= thumbRect.bottom;

    if (clickedThumb) {
      dragOffsetRef.current = event.clientY - thumbRect.top;
    } else {
      dragOffsetRef.current = thumbRect.height / 2;
      scrollToClientY(event.clientY, false);
    }

    draggingRef.current = true;
    setIsDragging(true);
  };

  return (
    <div
      ref={railRef}
      role="scrollbar"
      aria-label="Page scroll progress"
      aria-orientation="vertical"
      aria-controls="main-content"
      onPointerDown={handleRailPointerDown}
      className={`group fixed top-1 bottom-1 right-0 z-40 w-4 select-none transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      } ${isDragging ? "cursor-grabbing" : "cursor-pointer"}`}
    >
      <div
        ref={thumbRef}
        className={`mx-auto rounded-full bg-white/30 transition-[width,background-color] duration-200 will-change-transform group-hover:w-[5px] group-hover:bg-white/60 ${
          isDragging ? "w-[5px] bg-white/80" : "w-[3px]"
        }`}
      />
    </div>
  );
}
