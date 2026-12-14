import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { serviceShowcaseImages } from "../data/serviceImages";

const slideDelay = 5000;

export default function HeroServiceCarousel({ services }) {
  const track = useRef(null);
  const isVisible = useInView(track, { amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const canRotate = services.length > 1 && !prefersReducedMotion && !paused;
  const isRotating = canRotate && isVisible && !hovered && !focused;

  const goToSlide = useCallback((index, behavior) => {
    const carousel = track.current;
    const slide = carousel?.children[index];
    if (slide) carousel.scrollTo({ left: slide.offsetLeft, behavior });
  }, []);

  useEffect(() => {
    if (!isRotating) return;

    const timer = window.setTimeout(() => {
      const next = (active + 1) % services.length;
      goToSlide(next, next === 0 ? "instant" : "smooth");
    }, slideDelay);
    return () => window.clearTimeout(timer);
  }, [active, goToSlide, isRotating, services.length]);

  function move(direction) {
    const next = (active + direction + services.length) % services.length;
    const wraps = Math.abs(next - active) > 1;
    goToSlide(next, prefersReducedMotion || wraps ? "instant" : "smooth");
  }

  function updateActive(event) {
    const { scrollLeft, clientWidth } = event.currentTarget;
    if (clientWidth) {
      const index = Math.round(scrollLeft / clientWidth);
      setActive(Math.min(services.length - 1, Math.max(0, index)));
    }
  }

  return (
    <section
      className="hero-service-carousel"
      aria-label="Featured pest control services"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div ref={track} className="hero-service-track" onScroll={updateActive}>
        {services.map((service, index) => {
          const image = serviceShowcaseImages[service.slug];
          return (
            <div
              key={service.slug}
              className="hero-service-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${services.length}`}
              aria-hidden={index !== active}
            >
              <Link to={`/services/${service.slug}`} tabIndex={index === active ? undefined : -1}>
                <h2 className="hero-service-title font-display">
                  <span>{service.name}</span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </h2>
                <img
                  className="hero-service-photo"
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes={image.srcSet ? "(min-width: 1024px) 40vw, (min-width: 768px) 44vw, 90vw" : undefined}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : undefined}
                  decoding={index === 0 ? undefined : "async"}
                />
              </Link>
            </div>
          );
        })}
      </div>

      <div className="hero-service-controls">
        <span className="hero-service-count" aria-live={isRotating ? "off" : "polite"}>
          <span className="sr-only">Slide </span>{active + 1} / {services.length}
        </span>
        <div className="hero-service-buttons">
          <button type="button" aria-label="Previous service" onClick={() => move(-1)}>
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          {!prefersReducedMotion && (
            <button
              type="button"
              aria-label={paused ? "Start automatic slides" : "Pause automatic slides"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
            </button>
          )}
          <button type="button" aria-label="Next service" onClick={() => move(1)}>
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
