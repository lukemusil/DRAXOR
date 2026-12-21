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
    const [dragging, setDragging] = useState(false);

    const setWidth = useCallback(() => {
      const track = trackRef.current;
      if (!track) return 0;
      return track.scrollWidth / 3;
    }, []);

    const recenter = useCallback(() => {
      const scroller = scrollerRef.current;
      const width = setWidth();
      if (!scroller || width <= 0) return;
      const left = scroller.scrollLeft;
      if (left < width * 0.5) {
        loopingRef.current = true;
        scroller.scrollLeft = left + width;
        loopingRef.current = false;
      } else if (left >= width * 1.5) {
        loopingRef.current = true;
        scroller.scrollLeft = left - width;
        loopingRef.current = false;
      }
    }, [setWidth]);

    const jumpToMiddle = useCallback(() => {
      const scroller = scrollerRef.current;
      const width = setWidth();
      if (!scroller || width <= 0) return;
      loopingRef.current = true;
      scroller.scrollLeft = width;
      loopingRef.current = false;
    }, [setWidth]);

    const pause = useCallback((holdMs = PAUSE_AFTER_INTERACTION_MS) => {
      pausedUntilRef.current = performance.now() + holdMs;
    }, []);

    const slideStep = useCallback(() => {
      const track = trackRef.current;
      const slide = track?.querySelector<HTMLElement>("[data-carousel-slide]");
      if (!track || !slide) return 0;
      const styles = window.getComputedStyle(track);
      const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
      return slide.getBoundingClientRect().width + gap;
    }, []);

    const stepBy = useCallback(
      (direction: -1 | 1) => {
        const scroller = scrollerRef.current;
        if (!scroller) return;
        pause();
        const amount = slideStep();
        if (amount <= 0) return;
        scroller.scrollBy({
          left: direction * amount,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      },
      [pause, slideStep],
    );

    useImperativeHandle(ref, () => ({ prev: () => stepBy(-1), next: () => stepBy(1) }), [stepBy]);

    useEffect(() => {
      const scroller = scrollerRef.current;
      const track = trackRef.current;
      if (!scroller || !track) return;

      jumpToMiddle();

      const onScroll = () => {
        if (loopingRef.current) return;
        recenter();
      };
      scroller.addEventListener("scroll", onScroll, { passive: true });

      const resizeObserver = new ResizeObserver(() => {
        if (scroller.scrollLeft < 1) jumpToMiddle();
        else recenter();
      });
      resizeObserver.observe(scroller);
      resizeObserver.observe(track);

      let frame = 0;
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(48, now - last);
        last = now;
        const reduced = prefersReducedMotion();
        const paused =
          reduced ||
          hoveringRef.current ||
          focusedRef.current ||
          draggingRef.current ||
          now < pausedUntilRef.current;
        if (!paused) {
          scroller.scrollLeft += (DRIFT_PX_PER_SEC * dt) / 1000;
          recenter();
        }
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);

      return () => {
        scroller.removeEventListener("scroll", onScroll);
        resizeObserver.disconnect();
        window.cancelAnimationFrame(frame);
      };
    }, [jumpToMiddle, recenter, items.length]);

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
      scroller.scrollLeft = dragStartScrollRef.current - delta;
      recenter();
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
        }}
        onMouseLeave={() => {
          hoveringRef.current = false;
          pause();
        }}
        onFocusCapture={() => {
          focusedRef.current = true;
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
          onTouchStart={() => pause()}
          onWheel={() => pause()}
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
