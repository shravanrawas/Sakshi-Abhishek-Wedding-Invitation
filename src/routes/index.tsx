import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Clock3, Flower2, MapPin, Volume2, VolumeX } from "lucide-react";

const VENUE_NAME = "Aashirwad Mangal Karyalay";
const VENUE_MAP_LINK =
  "https://www.google.com/maps/place/Ashirwad+Mangal+Karyalay/@19.4784222,75.3818601,19.64z/data=!4m6!3m5!1s0x3bdb130f3432e79d:0x7a9132b38108bf9b!8m2!3d19.4783192!4d75.3818868!16s%2Fg%2F11g6vld_dt?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D";
const venueMapHref =
  VENUE_MAP_LINK ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE_NAME)}`;
const venueMapEmbedSrc = "https://maps.google.com/maps?q=19.4783192,75.3818868&z=19&output=embed";
const AUTO_SCROLL_DELAY_MS = 1500;
const AUTO_SCROLL_SPEED_PX_PER_SECOND = 80;

import toranImage from "@/assets/wedding-toran.png";
import ganeshImage from "@/assets/ganesh-photo.png";
import haldiImage from "@/assets/haldi-photo.jpg";
import WeddingImage from "@/assets/wedding-couple.png";
import coupleImage from "@/assets/couple-photo.jpg";
import weddingMusic from "@/assets/Jashn_E_Bahaara_Instrumental.mp3";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sakshi & Abhishek | Wedding Invitation" },
      {
        name: "description",
        content:
          "With the blessings of our families, Sakshi and Abhishek invite you to celebrate their wedding.",
      },
      { property: "og:title", content: "Sakshi & Abhishek | Wedding Invitation" },
      {
        property: "og:description",
        content:
          "An Indian Wedding celebration for Sakshi and Abhishek. Join us for a day filled with joy, blessings, and togetherness.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [musicStatus, setMusicStatus] = useState<
    "starting" | "playing" | "paused" | "blocked" | "error"
  >("starting");
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState("yes");
  const [guestCount, setGuestCount] = useState("1");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.play().then(
      () => setMusicStatus("playing"),
      () => setMusicStatus("blocked"),
    );
  }, []);

  useEffect(() => {
    function removeInteractionListeners() {
      window.removeEventListener("pointerdown", startMusicAfterInteraction);
      window.removeEventListener("keydown", startMusicAfterInteraction);
    }

    function startMusicAfterInteraction(event: PointerEvent | KeyboardEvent) {
      removeInteractionListeners();

      if (event.target instanceof Element && event.target.closest("[data-music-toggle]")) {
        return;
      }

      const audio = audioRef.current;
      if (!audio || !audio.paused) return;

      audio.play().then(
        () => setMusicStatus("playing"),
        () => setMusicStatus("blocked"),
      );
    }

    window.addEventListener("pointerdown", startMusicAfterInteraction);
    window.addEventListener("keydown", startMusicAfterInteraction);

    return removeInteractionListeners;
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.scrollY > 0) {
      return;
    }

    let isCancelled = false;
    let animationFrameId = 0;
    let startDelayId = 0;
    let previousFrameTime: number | null = null;

    function removeInteractionListeners() {
      window.removeEventListener("wheel", stopAutoScroll);
      window.removeEventListener("touchstart", stopAutoScroll);
      window.removeEventListener("pointerdown", stopAutoScroll);
      window.removeEventListener("keydown", stopAutoScroll);
    }

    function stopAutoScroll() {
      if (isCancelled) return;
      isCancelled = true;
      window.clearTimeout(startDelayId);
      window.cancelAnimationFrame(animationFrameId);
      removeInteractionListeners();
    }

    function scrollFrame(timestamp: number) {
      if (isCancelled) return;

      const scroller = document.scrollingElement;
      if (!scroller) {
        stopAutoScroll();
        return;
      }

      const maxScrollTop = scroller.scrollHeight - window.innerHeight;
      if (scroller.scrollTop >= maxScrollTop) {
        stopAutoScroll();
        return;
      }

      const elapsedSeconds = previousFrameTime
        ? Math.min((timestamp - previousFrameTime) / 1000, 0.05)
        : 0;
      previousFrameTime = timestamp;
      scroller.scrollTop = Math.min(
        scroller.scrollTop + elapsedSeconds * AUTO_SCROLL_SPEED_PX_PER_SECOND,
        maxScrollTop,
      );
      animationFrameId = window.requestAnimationFrame(scrollFrame);
    }

    window.addEventListener("wheel", stopAutoScroll, { passive: true });
    window.addEventListener("touchstart", stopAutoScroll, { passive: true });
    window.addEventListener("pointerdown", stopAutoScroll, { passive: true });
    window.addEventListener("keydown", stopAutoScroll);
    startDelayId = window.setTimeout(() => {
      animationFrameId = window.requestAnimationFrame(scrollFrame);
    }, AUTO_SCROLL_DELAY_MS);

    return stopAutoScroll;
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch {
      setMusicStatus("blocked");
    }
  }

  return (
    <main className="invitation-page">
      <audio
        ref={audioRef}
        src={weddingMusic}
        autoPlay
        loop
        preload="auto"
        onPlay={() => setMusicStatus("playing")}
        onPause={() => setMusicStatus("paused")}
        onError={() => setMusicStatus("error")}
      />
      <button
        type="button"
        className="music-toggle"
        data-music-toggle
        onClick={toggleMusic}
        aria-label={
          musicStatus === "playing"
            ? "Pause background music"
            : musicStatus === "error"
              ? "Background music unavailable"
              : "Play background music"
        }
        aria-pressed={musicStatus === "playing"}
        disabled={musicStatus === "error"}
      >
        {musicStatus === "playing" ? (
          <Volume2 aria-hidden="true" size={18} />
        ) : (
          <VolumeX aria-hidden="true" size={18} />
        )}
        <span>
          {musicStatus === "playing"
            ? "Music on"
            : musicStatus === "error"
              ? "Music unavailable"
              : "Tap for music"}
        </span>
      </button>
      <div className="soft-bubbles" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
      <article className="invitation-paper">
        <div className="invitation-content">
          <section aria-labelledby="couple-names" className="invitation-hero">
            <img
              src={toranImage}
              alt="A hand-painted marigold and jasmine toran beneath an ornate Indian arch"
              className="toran-illustration"
            />
            <div className="hero-shade" />
            <header className="invitation-opening text-center">
              <p className="font-display font-bold text-xl text-paper" lang="hi">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <div className="mt-3 sm:mt-4 flex items-center justify-center gap-2 sm:gap-3 text-[10px] sm:text-xs uppercase text-paper/80 px-4">
                <span className="h-px w-4 sm:w-8 bg-antique-gold shrink-0" />
                <span className="tracking-[0.12em] sm:tracking-[0.18em] text-center">
                  With the blessings of our families
                </span>
                <span className="h-px w-4 sm:w-8 bg-antique-gold shrink-0" />
              </div>
            </header>
            <img
              src={ganeshImage}
              alt="Lord Ganesha blessing the wedding"
              className="ganesh-illustration animate-pulse"
            />
            <div className="hero-copy text-center">
              <p className="font-sans font-bold  text-xl uppercase tracking-[0.15em] text-saffron">
                शुभमंगल विवाह सोहळा
              </p>
              <h1
                id="couple-names"
                className="mt-5 font-display text-5xl leading-[0.95] text-paper sm:text-7xl"
              >
                <span>Sakshi</span>
                <span className="ampersand">&amp;</span>
                <span>Abhishek</span>
              </h1>
              <p className="mt-4 font-display text-lg italic text-paper/90 sm:text-xl">
                A new chapter, blessed by love
              </p>
            </div>
            <a
              className="hero-scroll"
              href="#invitation-details"
              aria-label="Scroll to invitation details"
            >
              <ArrowDown aria-hidden="true" size={17} />
            </a>
          </section>

          <section className="scratch-section text-center" aria-labelledby="scratch-section-title">
            <SectionHeading
              eyebrow="A little surprise"
              title="Scratch to reveal"
              id="scratch-section-title"
            />
            <p className="scratch-section-copy">
              Gently scratch the card to uncover the wedding date, or tap the button below.
            </p>
            <ScratchDateCard />
          </section>

          <section className="welcome-section text-center" aria-labelledby="welcome-title">
            <div className="welcome-inner">
              <div className="welcome-copy">
                <Flower2
                  aria-hidden="true"
                  className="mx-auto h-6 w-6 text-saffron"
                  strokeWidth={1.4}
                />
                <h2 id="welcome-title" className="mt-3 font-display text-3xl text-wine sm:text-4xl">
                  A joyful beginning
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                  With hearts full of happiness, we invite you to join us as our families come
                  together to celebrate the promise of a beautiful life ahead.
                </p>
              </div>
              <div className="welcome-photo-frame">
                <img
                  src={coupleImage}
                  alt="Sakshi and Abhishek together in traditional wedding attire"
                  className="welcome-photo"
                />
              </div>
            </div>
          </section>

          <section className="haldi-feature-section" aria-labelledby="haldi-title">
            <div className="haldi-feature-inner">
              <div className="haldi-photo-frame">
                <img
                  src={haldiImage}
                  alt="A wedding couple seated beneath marigold garlands and golden chandeliers"
                  className="haldi-feature-photo"
                />
              </div>
              <div className="haldi-feature-copy text-center">
                <SectionHeading
                  eyebrow="A golden tradition"
                  title="Haldi Ceremony"
                  id="haldi-title"
                />
                <p className="haldi-feature-description">
                  An evening of color, laughter, and blessings, made even more special by sharing it
                  with the people we love.
                </p>
                <p className="haldi-feature-date">
                  <Flower2 aria-hidden="true" size={18} />
                  24 February <span aria-hidden="true">·</span> 7:00 PM
                </p>
                <a className="haldi-feature-link" href="#celebration-title">
                  Explore the celebrations <ArrowRight aria-hidden="true" size={16} />
                </a>
              </div>
            </div>
          </section>
          <section className="haldi-feature-section" aria-labelledby="haldi-title">
            <div className="haldi-feature-inner">
              <div className="haldi-photo-frame">
                <img
                  src={WeddingImage}
                  alt="A wedding couple seated beneath marigold garlands and golden chandeliers"
                  className="haldi-feature-photo"
                />
              </div>
              <div className="haldi-feature-copy text-center">
                <SectionHeading
                  eyebrow="A golden tradition"
                  title="Wedding Ceremony"
                  id="wedding-title"
                />
                <p className="haldi-feature-description">
                  An evening of color, laughter, and blessings, made even more special by sharing it
                  with the people we love.
                </p>
                <p className="haldi-feature-date">
                  <Flower2 aria-hidden="true" size={18} />
                  25 February <span aria-hidden="true">·</span> 12:00 PM
                </p>
                <a className="haldi-feature-link" href="#celebration-title">
                  Explore the celebrations <ArrowRight aria-hidden="true" size={16} />
                </a>
              </div>
            </div>
          </section>

          <section className="celebration-section" aria-labelledby="celebration-title">
            <SectionHeading
              eyebrow="Save these moments"
              title="Two days of joy"
              id="celebration-title"
            />
            <div className="celebration-cards">
              <article className="celebration-card">
                <div className="celebration-date" aria-label="February 24">
                  <span>24</span>
                  <span>FEB</span>
                </div>
                <div className="celebration-card-content">
                  <p className="celebration-kicker">The evening celebration</p>
                  <h3 className="celebration-card-title">Haldi</h3>
                  <p className="celebration-description">
                    An evening of color, laughter, and blessings as we celebrate together.
                  </p>
                  <p className="celebration-time">
                    <Clock3 aria-hidden="true" size={16} />
                    7:00 PM
                  </p>
                </div>
                <Flower2 aria-hidden="true" className="celebration-flower" />
              </article>
              <article className="celebration-card celebration-card-wedding">
                <div className="celebration-date" aria-label="February 25">
                  <span>25</span>
                  <span>FEB</span>
                </div>
                <div className="celebration-card-content">
                  <p className="celebration-kicker">The wedding day</p>
                  <h3 className="celebration-card-title">Wedding</h3>
                  <p className="celebration-description">
                    Join Sakshi and Abhishek as they begin their new chapter, surrounded by loved
                    ones.
                  </p>
                  <p className="celebration-time">
                    <Clock3 aria-hidden="true" size={16} />
                    12:00 PM
                  </p>
                </div>
                <Flower2 aria-hidden="true" className="celebration-flower" />
              </article>
            </div>
          </section>

          <section className="venue-section text-center" aria-labelledby="venue-title">
            <SectionHeading eyebrow="A place to gather" title="The venue" id="venue-title" />
            <div className="venue-card">
              <MapPin
                aria-hidden="true"
                className="mx-auto h-6 w-6 text-saffron"
                strokeWidth={1.5}
              />
              <p className="mt-2 font-display text-2xl text-wine sm:text-3xl">{VENUE_NAME}</p>
              <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-muted-foreground">
                Join us at the hall as we celebrate the Haldi and wedding together.
              </p>
              <div className="venue-map">
                <iframe
                  title={`Map of ${VENUE_NAME}`}
                  src={venueMapEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <Button asChild className="venue-map-button">
                <a href={venueMapHref} rel="noreferrer" target="_blank">
                  View on map <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </section>

          <footer className="invitation-footer text-center">
            <span className="footer-rule" />
            <p className="font-display text-2xl italic text-wine">
              With love, Sakshi &amp; Abhishek
            </p>
            <p className="mt-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
              Together with our families
            </p>
          </footer>
        </div>
      </article>
    </main>
  );
}

function ScratchDateCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const isScratching = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      setRevealed(true);
      return;
    }

    function drawCover() {
      const bounds = canvas.getBoundingClientRect();
      const scale = window.devicePixelRatio || 1;
      const width = bounds.width;
      const height = bounds.height;

      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);

      const gold = context.createLinearGradient(0, 0, width, height);
      gold.addColorStop(0, "#bd8d3c");
      gold.addColorStop(0.5, "#e6c774");
      gold.addColorStop(1, "#b47b2a");
      context.fillStyle = gold;
      context.fillRect(0, 0, width, height);

      for (let index = 0; index < 36; index += 1) {
        const x = (index * 83) % width;
        const y = (index * 47) % height;
        context.beginPath();
        context.arc(x, y, (index % 3) + 1, 0, Math.PI * 2);
        context.fillStyle = "rgba(255, 255, 255, 0.17)";
        context.fill();
      }

      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = "#573a1d";
      context.font = `600 ${Math.min(16, Math.max(12, width * 0.045))}px "DM Sans", sans-serif`;
      context.fillText("SCRATCH HERE", width / 2, height / 2 - 9);
      context.font = `400 ${Math.min(13, Math.max(10, width * 0.036))}px "DM Sans", sans-serif`;
      context.fillText("to reveal the wedding date", width / 2, height / 2 + 13);
    }

    drawCover();
    window.addEventListener("resize", drawCover);

    return () => window.removeEventListener("resize", drawCover);
  }, []);

  function getPoint(event: ReactPointerEvent<HTMLCanvasElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }

  function startScratching(event: ReactPointerEvent<HTMLCanvasElement>) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    isScratching.current = true;
    lastPoint.current = getPoint(event);
    eraseStroke(event.currentTarget, lastPoint.current, lastPoint.current);
  }

  function continueScratching(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!isScratching.current || !lastPoint.current) return;

    event.preventDefault();
    const nextPoint = getPoint(event);
    eraseStroke(event.currentTarget, lastPoint.current, nextPoint);
    lastPoint.current = nextPoint;
  }

  function stopScratching(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!isScratching.current) return;

    isScratching.current = false;
    lastPoint.current = null;
    const canvas = event.currentTarget;
    const context = canvas.getContext("2d");
    if (!context) return;

    const { width, height } = canvas;
    const pixels = context.getImageData(0, 0, width, height).data;
    const sampleStep = Math.max(2, Math.floor(Math.min(width, height) / 100));
    let sampledPixels = 0;
    let clearedPixels = 0;

    for (let y = 0; y < height; y += sampleStep) {
      for (let x = 0; x < width; x += sampleStep) {
        sampledPixels += 1;
        if (pixels[(y * width + x) * 4 + 3] < 128) clearedPixels += 1;
      }
    }

    if (clearedPixels / sampledPixels >= 0.3) setRevealed(true);
  }

  function eraseStroke(
    canvas: HTMLCanvasElement,
    start: { x: number; y: number },
    end: { x: number; y: number },
  ) {
    const context = canvas.getContext("2d");
    if (!context) return;

    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 34;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();
  }

  return (
    <div className="scratch-card-shell">
      <div className="scratch-card">
        {revealed ? (
          <div className="scratch-card-content" role="status">
            <p className="scratch-card-label">The wedding day</p>
            <p className="scratch-card-date">25 February</p>
            <p className="scratch-card-caption">A new beginning for Sakshi &amp; Abhishek</p>
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            className="scratch-card-cover"
            aria-hidden="true"
            onPointerDown={startScratching}
            onPointerMove={continueScratching}
            onPointerUp={stopScratching}
            onPointerCancel={stopScratching}
          />
        )}
      </div>
      {!revealed && (
        <button className="scratch-reveal-button" type="button" onClick={() => setRevealed(true)}>
          Reveal without scratching
        </button>
      )}
    </div>
  );
}

function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-2 font-display text-3xl text-wine sm:text-4xl">
        {title}
      </h2>
      <span className="section-flourish" aria-hidden="true">
        <span />
        <Flower2 size={15} strokeWidth={1.4} />
        <span />
      </span>
    </div>
  );
}
