import React, {
  Children,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ReactNode,
} from "react";

const PAUSE_AFTER_INTERACTION_MS = 4000;
const DRIFT_PX_PER_SEC = 22;
const DRAG_CLICK_THRESHOLD_PX = 6;
const STEP_DURATION_MS = 380;

export type InfiniteCarouselHandle = {
  prev: () => void;
  next: () => void;
};

type InfiniteCarouselProps = {
  children: ReactNode;
  label: string;
  gapClassName?: string;
  gap?: string;
};

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function disableCloneFocus(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("a, button, input, select, textarea, [tabindex]").forEach((node) => {
    node.tabIndex = -1;
  });
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export const InfiniteCarousel = forwardRef<InfiniteCarouselHandle, InfiniteCarouselProps>(
  function InfiniteCarousel({ children, label, gapClassName = "gap-6", gap = "1.5rem" }, ref) {
    const items = Children.toArray(children);
    const scrollerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const pausedUntilRef = useRef(0);
    const hoveringRef = useRef(false);
    const focusedRef = useRef(false);
    const draggingRef = useRef(false);
    const dragMovedRef = useRef(false);
    const pointerIdRef = useRef<number | null>(null);
    const dragStartXRef = useRef(0);
    const dragStartScrollRef = useRef(0);
    const loopingRef = useRef(false);
    const steppingRef = useRef(false);
    const stepFrameRef = useRef(0);
    const driftCarryRef = useRef(0);
    const visibleRef = useRef(false);
    const userScrollRef = useRef(false);
    const snapTimerRef = useRef(0);
    const [dragging, setDragging] = useState(false);

    const trackGap = useCallback(() => {
      const track = trackRef.current;
      if (!track) return 0;
      const styles = window.getComputedStyle(track);
      return Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    }, []);

    const setWidth = useCallback(() => {
      const track = trackRef.current;
      if (!track) return 0;
      return (track.scrollWidth + trackGap()) / 3;
    }, [trackGap]);

    const wrapScroll = useCallback(
      (value: number) => {
        const width = setWidth();
        if (width <= 0) return value;
        let next = value;
        while (next < width * 0.5) next += width;
        while (next >= width * 1.5) next -= width;
        return next;
      },
      [setWidth],
    );

    const applyScroll = useCallback((value: number) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      loopingRef.current = true;
      scroller.scrollLeft = value;
      window.requestAnimationFrame(() => {
        loopingRef.current = false;
      });
    }, []);

    const recenter = useCallback(() => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const wrapped = wrapScroll(scroller.scrollLeft);
      if (Math.abs(wrapped - scroller.scrollLeft) > 0.5) applyScroll(wrapped);
    }, [applyScroll, wrapScroll]);

    const jumpToMiddle = useCallback(() => {
      const width = setWidth();
      if (width <= 0) return;
      applyScroll(width);
    }, [applyScroll, setWidth]);

    const pause = useCallback((holdMs = PAUSE_AFTER_INTERACTION_MS) => {
      pausedUntilRef.current = performance.now() + holdMs;
    }, []);

    const slideStep = useCallback(() => {
      const track = trackRef.current;
      const slide = track?.querySelector<HTMLElement>("[data-carousel-slide]");
      if (!slide) return 0;
      return slide.getBoundingClientRect().width + trackGap();
    }, [trackGap]);

    const alignedScroll = useCallback(
      (direction: -1 | 0 | 1) => {
        const scroller = scrollerRef.current;
        const step = slideStep();
        const width = setWidth();
        if (!scroller || step <= 0 || width <= 0) return scroller?.scrollLeft ?? 0;
        const left = wrapScroll(scroller.scrollLeft);
        const index = Math.round((left - width) / step) + direction;
        return wrapScroll(width + index * step);
      },
      [setWidth, slideStep, wrapScroll],
    );

    const animateTo = useCallback(
      (target: number) => {
        const scroller = scrollerRef.current;
        if (!scroller) return;
        window.cancelAnimationFrame(stepFrameRef.current);
        const start = wrapScroll(scroller.scrollLeft);
        let delta = target - start;
        const width = setWidth();
        if (width > 0) {
          if (delta > width / 2) delta -= width;
          if (delta < -width / 2) delta += width;
        }
        if (prefersReducedMotion() || Math.abs(delta) < 0.5) {
          applyScroll(wrapScroll(start + delta));
          steppingRef.current = false;
          return;
        }
        steppingRef.current = true;
        const started = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - started) / STEP_DURATION_MS);
          applyScroll(wrapScroll(start + delta * easeOutCubic(t)));
          if (t < 1) {
            stepFrameRef.current = window.requestAnimationFrame(tick);
            return;
          }
          steppingRef.current = false;
          recenter();
        };
        stepFrameRef.current = window.requestAnimationFrame(tick);
      },
      [applyScroll, recenter, setWidth, wrapScroll],
    );

    const snapToNearest = useCallback(() => {
      animateTo(alignedScroll(0));
    }, [alignedScroll, animateTo]);

    const stepBy = useCallback(
      (direction: -1 | 1) => {
        pause();
        animateTo(alignedScroll(direction));
      },
      [alignedScroll, animateTo, pause],
    );

    useImperativeHandle(ref, () => ({ prev: () => stepBy(-1), next: () => stepBy(1) }), [stepBy]);

    useEffect(() => {
      const scroller = scrollerRef.current;
      const track = trackRef.current;
      if (!scroller || !track) return;

      jumpToMiddle();

      const onScroll = () => {
        if (loopingRef.current || steppingRef.current) return;
        recenter();
        if (!userScrollRef.current) return;
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = window.setTimeout(() => {
          if (!draggingRef.current && !steppingRef.current) {
            userScrollRef.current = false;
            snapToNearest();
          }
        }, 220);
      };
      scroller.addEventListener("scroll", onScroll, { passive: true });

      const resizeObserver = new ResizeObserver(() => {
        if (scroller.scrollLeft < 1) jumpToMiddle();
        else recenter();
      });
      resizeObserver.observe(scroller);
      resizeObserver.observe(track);

      const intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          visibleRef.current = Boolean(entry?.isIntersecting);
        },
        { threshold: 0.2 },
      );
      intersectionObserver.observe(scroller);

      let frame = 0;
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(48, now - last);
        last = now;
        const reduced = prefersReducedMotion();
        const paused =
          reduced ||
          !visibleRef.current ||
          hoveringRef.current ||
          focusedRef.current ||
          draggingRef.current ||
          steppingRef.current ||
          now < pausedUntilRef.current;
        if (!paused) {
          driftCarryRef.current += (DRIFT_PX_PER_SEC * dt) / 1000;
          const step = Math.floor(driftCarryRef.current);
          if (step >= 1) {
            driftCarryRef.current -= step;
            applyScroll(wrapScroll(scroller.scrollLeft + step));
          }
        }
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);

      return () => {
        scroller.removeEventListener("scroll", onScroll);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        window.clearTimeout(snapTimerRef.current);
        window.cancelAnimationFrame(frame);
        window.cancelAnimationFrame(stepFrameRef.current);
      };
    }, [applyScroll, jumpToMiddle, recenter, snapToNearest, wrapScroll, items.length]);

    useEffect(() => {
      const track = trackRef.current;
      if (!track) return;
      track.querySelectorAll<HTMLElement>("[data-carousel-clone]").forEach((clone) => {
        disableCloneFocus(clone);
      });
    }, [items.length]);

    const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
      pause();
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      const scroller = scrollerRef.current;
      if (!scroller) return;
      window.cancelAnimationFrame(stepFrameRef.current);
      steppingRef.current = false;
      draggingRef.current = true;
      dragMovedRef.current = false;
      pointerIdRef.current = event.pointerId;
      dragStartXRef.current = event.clientX;
      dragStartScrollRef.current = scroller.scrollLeft;
    };

    const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current || pointerIdRef.current !== event.pointerId) return;
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const delta = event.clientX - dragStartXRef.current;
      if (!dragMovedRef.current && Math.abs(delta) > DRAG_CLICK_THRESHOLD_PX) {
        dragMovedRef.current = true;
        setDragging(true);
        scroller.setPointerCapture(event.pointerId);
      }
      if (!dragMovedRef.current) return;
      userScrollRef.current = true;
      applyScroll(wrapScroll(dragStartScrollRef.current - delta));
    };

    const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
      if (pointerIdRef.current !== event.pointerId) return;
      const scroller = scrollerRef.current;
      draggingRef.current = false;
      pointerIdRef.current = null;
      setDragging(false);
      pause();
      if (scroller?.hasPointerCapture(event.pointerId)) {
        scroller.releasePointerCapture(event.pointerId);
      }
      if (dragMovedRef.current) snapToNearest();
    };

    const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
      if (!dragMovedRef.current) return;
      event.preventDefault();
      event.stopPropagation();
      dragMovedRef.current = false;
    };

    const copies = [0, 1, 2] as const;

    return (
      <div
        className="product-loop"
        style={{ ["--loop-gap" as string]: gap }}
        onMouseEnter={() => {
          hoveringRef.current = true;
          if (!draggingRef.current) snapToNearest();
        }}
        onMouseLeave={() => {
          hoveringRef.current = false;
          pause();
        }}
        onFocusCapture={() => {
          focusedRef.current = true;
          if (!draggingRef.current) snapToNearest();
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            focusedRef.current = false;
            pause();
          }
        }}
      >
        <div
          ref={scrollerRef}
          className={`product-loop-scroller${dragging ? " is-dragging" : ""}`}
          role="region"
          aria-roledescription="carousel"
          aria-label={label}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={onClickCapture}
          onTouchStart={() => {
            userScrollRef.current = true;
            pause();
          }}
          onWheel={() => {
            userScrollRef.current = true;
            pause();
          }}
        >
          <div ref={trackRef} className={`product-loop-track ${gapClassName}`}>
            {copies.map((copy) =>
              items.map((child, index) => {
                const clone = copy !== 1;
                return (
                  <div
                    key={`${copy}-${index}`}
                    data-carousel-slide=""
                    data-carousel-clone={clone ? "" : undefined}
                    className="product-loop-slide"
                    aria-hidden={clone ? true : undefined}
                    inert={clone ? true : undefined}
                  >
                    {child}
                  </div>
                );
              }),
            )}
          </div>
        </div>
      </div>
    );
  },
);

export function CarouselNav({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  const buttonClass =
    "inline-flex h-10 w-10 items-center justify-center border border-[#221c16] bg-black text-lg leading-none text-[#d8a876] transition-colors hover:border-[#d8a876] hover:text-[#f5eee6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5eee6]";

  return (
    <div className="flex items-center gap-2">
      <button type="button" className={buttonClass} aria-label="Předchozí položka" onClick={onPrev}>
        ←
      </button>
      <button type="button" className={buttonClass} aria-label="Další položka" onClick={onNext}>
        →
      </button>
    </div>
  );
}
