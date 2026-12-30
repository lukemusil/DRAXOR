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
const DRAG_LOCK_PX = 6;
const STEP_DURATION_MS = 380;
const INERTIA_FRICTION = 0.95;
const INERTIA_MIN_VELOCITY = 0.02;
const COPY_BUFFER_PX = 64;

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

type AxisLock = "pending" | "horizontal" | "vertical";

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

function wrapOffset(offset: number, width: number) {
  if (width <= 0) return 0;
  return ((offset % width) + width) % width;
}

function wheelPixels(event: WheelEvent) {
  const factor = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerWidth : 1;
  return { x: event.deltaX * factor, y: event.deltaY * factor };
}

export const InfiniteCarousel = forwardRef<InfiniteCarouselHandle, InfiniteCarouselProps>(
  function InfiniteCarousel({ children, label, gapClassName = "gap-6", gap = "1.5rem" }, ref) {
    const items = Children.toArray(children);
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const offsetRef = useRef(0);
    const setWidthRef = useRef(0);
    const pausedUntilRef = useRef(0);
    const hoveringRef = useRef(false);
    const focusedRef = useRef(false);
    const draggingRef = useRef(false);
    const dragMovedRef = useRef(false);
    const pointerIdRef = useRef<number | null>(null);
    const axisLockRef = useRef<AxisLock>("pending");
    const dragStartXRef = useRef(0);
    const dragStartYRef = useRef(0);
    const dragStartOffsetRef = useRef(0);
    const lastPointerXRef = useRef(0);
    const lastPointerTimeRef = useRef(0);
    const velocityRef = useRef(0);
    const inertiaRef = useRef(false);
    const steppingRef = useRef(false);
    const stepFrameRef = useRef(0);
    const visibleRef = useRef(false);
    const [dragging, setDragging] = useState(false);
    const [copyCount, setCopyCount] = useState(1);

    const applyTransform = useCallback(() => {
      const track = trackRef.current;
      const width = setWidthRef.current;
      if (!track) return;
      const wrapped = wrapOffset(offsetRef.current, width);
      offsetRef.current = wrapped;
      track.style.transform = `translate3d(${-wrapped}px, 0, 0)`;
    }, []);

    const measure = useCallback(() => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track || items.length === 0) return;
      const slides = track.querySelectorAll<HTMLElement>("[data-carousel-slide]");
      if (slides.length < items.length + 1) return;
      const width = slides[items.length].offsetLeft - slides[0].offsetLeft;
      if (width <= 0) return;
      setWidthRef.current = width;
      const viewportWidth = viewport.clientWidth;
      const needed = Math.max(3, Math.ceil((width + viewportWidth + COPY_BUFFER_PX) / width));
      setCopyCount((current) => (current === needed ? current : needed));
      applyTransform();
    }, [applyTransform, items.length]);

    const pause = useCallback((holdMs = PAUSE_AFTER_INTERACTION_MS) => {
      pausedUntilRef.current = performance.now() + holdMs;
    }, []);

    const slideStep = useCallback(() => {
      const track = trackRef.current;
      const first = track?.querySelector<HTMLElement>("[data-carousel-slide]");
      const second = first?.nextElementSibling as HTMLElement | null;
      if (!first) return 0;
      if (second) return second.offsetLeft - first.offsetLeft;
      const styles = track ? window.getComputedStyle(track) : null;
      const gapPx = styles ? Number.parseFloat(styles.columnGap || styles.gap || "0") || 0 : 0;
      return first.getBoundingClientRect().width + gapPx;
    }, []);

    const stopMotion = useCallback(() => {
      window.cancelAnimationFrame(stepFrameRef.current);
      steppingRef.current = false;
      inertiaRef.current = false;
      velocityRef.current = 0;
    }, []);

    const nearestOffset = useCallback(
      (direction: -1 | 0 | 1) => {
        const step = slideStep();
        const width = setWidthRef.current;
        if (step <= 0 || width <= 0) return offsetRef.current;
        const current = wrapOffset(offsetRef.current, width);
        const index = Math.round(current / step) + direction;
        return wrapOffset(index * step, width);
      },
      [slideStep],
    );

    const animateTo = useCallback(
      (target: number) => {
        stopMotion();
        const width = setWidthRef.current;
        const start = wrapOffset(offsetRef.current, width);
        let delta = target - start;
        if (width > 0) {
          if (delta > width / 2) delta -= width;
          if (delta < -width / 2) delta += width;
        }
        if (prefersReducedMotion() || Math.abs(delta) < 0.5) {
          offsetRef.current = wrapOffset(start + delta, width);
          applyTransform();
          return;
        }
        steppingRef.current = true;
        const started = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - started) / STEP_DURATION_MS);
          offsetRef.current = start + delta * easeOutCubic(t);
          applyTransform();
          if (t < 1) {
            stepFrameRef.current = window.requestAnimationFrame(tick);
            return;
          }
          steppingRef.current = false;
        };
        stepFrameRef.current = window.requestAnimationFrame(tick);
      },
      [applyTransform, stopMotion],
    );

    const snapToNearest = useCallback(() => {
      animateTo(nearestOffset(0));
    }, [animateTo, nearestOffset]);

    const stepBy = useCallback(
      (direction: -1 | 1) => {
        pause();
        animateTo(nearestOffset(direction));
      },
      [animateTo, nearestOffset, pause],
    );

    useImperativeHandle(ref, () => ({ prev: () => stepBy(-1), next: () => stepBy(1) }), [stepBy]);

    useEffect(() => {
      setCopyCount((current) => (current < 3 ? 3 : current));
    }, []);

    useEffect(() => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      measure();

      const resizeObserver = new ResizeObserver(() => {
        measure();
      });
      resizeObserver.observe(viewport);
      resizeObserver.observe(track);

      const intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          visibleRef.current = Boolean(entry?.isIntersecting);
        },
        { threshold: 0.2 },
      );
      intersectionObserver.observe(viewport);

      const onWheel = (event: WheelEvent) => {
        const delta = wheelPixels(event);
        if (Math.abs(delta.x) <= Math.abs(delta.y)) return;
        event.preventDefault();
        stopMotion();
        pause();
        offsetRef.current += delta.x;
        applyTransform();
      };
      viewport.addEventListener("wheel", onWheel, { passive: false });

      const onTouchMove = (event: TouchEvent) => {
        if (axisLockRef.current === "horizontal") event.preventDefault();
      };
      viewport.addEventListener("touchmove", onTouchMove, { passive: false });

      let frame = 0;
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(48, now - last);
        last = now;

        if (inertiaRef.current && !draggingRef.current && !steppingRef.current) {
          offsetRef.current += velocityRef.current * dt;
          velocityRef.current *= INERTIA_FRICTION ** (dt / 16);
          applyTransform();
          if (Math.abs(velocityRef.current) < INERTIA_MIN_VELOCITY) {
            inertiaRef.current = false;
            velocityRef.current = 0;
            snapToNearest();
          }
        } else {
          const reduced = prefersReducedMotion();
          const paused =
            reduced ||
            !visibleRef.current ||
            hoveringRef.current ||
            focusedRef.current ||
            draggingRef.current ||
            steppingRef.current ||
            inertiaRef.current ||
            now < pausedUntilRef.current;
          if (!paused) {
            offsetRef.current += (DRIFT_PX_PER_SEC * dt) / 1000;
            applyTransform();
          }
        }

        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);

      return () => {
        viewport.removeEventListener("wheel", onWheel);
        viewport.removeEventListener("touchmove", onTouchMove);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        window.cancelAnimationFrame(frame);
        window.cancelAnimationFrame(stepFrameRef.current);
      };
    }, [applyTransform, measure, pause, snapToNearest, stopMotion, copyCount, items.length]);

    useEffect(() => {
      const track = trackRef.current;
      if (!track) return;
      track.querySelectorAll<HTMLElement>("[data-carousel-clone]").forEach((clone) => {
        disableCloneFocus(clone);
      });
    }, [copyCount, items.length]);

    const beginPointer = (event: React.PointerEvent<HTMLDivElement>) => {
      pause();
      if (event.pointerType === "mouse" && event.button !== 0) return;
      stopMotion();
      pointerIdRef.current = event.pointerId;
      axisLockRef.current = "pending";
      dragMovedRef.current = false;
      draggingRef.current = false;
      dragStartXRef.current = event.clientX;
      dragStartYRef.current = event.clientY;
      dragStartOffsetRef.current = offsetRef.current;
      lastPointerXRef.current = event.clientX;
      lastPointerTimeRef.current = performance.now();
      velocityRef.current = 0;
    };

    const movePointer = (event: React.PointerEvent<HTMLDivElement>) => {
      if (pointerIdRef.current !== event.pointerId) return;
      const dx = event.clientX - dragStartXRef.current;
      const dy = event.clientY - dragStartYRef.current;

      if (axisLockRef.current === "pending") {
        if (Math.abs(dx) < DRAG_LOCK_PX && Math.abs(dy) < DRAG_LOCK_PX) return;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > DRAG_LOCK_PX) {
          axisLockRef.current = "horizontal";
          draggingRef.current = true;
          dragMovedRef.current = true;
          setDragging(true);
          viewportRef.current?.setPointerCapture(event.pointerId);
        } else {
          axisLockRef.current = "vertical";
          return;
        }
      }

      if (axisLockRef.current !== "horizontal") return;
      event.preventDefault();
      const now = performance.now();
      const dt = Math.max(1, now - lastPointerTimeRef.current);
      velocityRef.current = (lastPointerXRef.current - event.clientX) / dt;
      lastPointerXRef.current = event.clientX;
      lastPointerTimeRef.current = now;
      offsetRef.current = dragStartOffsetRef.current - dx;
      applyTransform();
    };

    const endPointer = (event: React.PointerEvent<HTMLDivElement>) => {
      if (pointerIdRef.current !== event.pointerId) return;
      const viewport = viewportRef.current;
      const wasHorizontal = axisLockRef.current === "horizontal" && dragMovedRef.current;
      pointerIdRef.current = null;
      draggingRef.current = false;
      axisLockRef.current = "pending";
      setDragging(false);
      pause();
      if (viewport?.hasPointerCapture(event.pointerId)) {
        viewport.releasePointerCapture(event.pointerId);
      }
      if (!wasHorizontal) return;
      if (prefersReducedMotion() || Math.abs(velocityRef.current) < INERTIA_MIN_VELOCITY) {
        snapToNearest();
        return;
      }
      inertiaRef.current = true;
    };

    const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
      if (!dragMovedRef.current) return;
      event.preventDefault();
      event.stopPropagation();
      dragMovedRef.current = false;
    };

    const copies = Array.from({ length: copyCount }, (_, copy) => copy);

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
          ref={viewportRef}
          className={`product-loop-scroller${dragging ? " is-dragging" : ""}`}
          role="region"
          aria-roledescription="carousel"
          aria-label={label}
          onPointerDown={beginPointer}
          onPointerMove={movePointer}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
          onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
        >
          <div ref={trackRef} className={`product-loop-track ${gapClassName}`}>
            {copies.map((copy) =>
              items.map((child, index) => {
                const clone = copy !== 0;
                return (
                  <div
                    key={`${copy}-${index}`}
                    data-carousel-slide=""
                    data-carousel-clone={clone ? "" : undefined}
                    className="product-loop-slide"
                    aria-hidden={clone ? true : undefined}
                    inert={clone ? true : undefined}
                    tabIndex={clone ? -1 : undefined}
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
