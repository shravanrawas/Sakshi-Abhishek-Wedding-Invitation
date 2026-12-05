import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Flower2,
  MapPin,
} from "lucide-react";

import toranImage from "@/assets/engagement-toran.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sakshi & Abhishek | Engagement Invitation" },
      {
        name: "description",
        content:
          "With the blessings of our families, Sakshi and Abhishek invite you to celebrate their engagement.",
      },
      { property: "og:title", content: "Sakshi & Abhishek | Engagement Invitation" },
      {
        property: "og:description",
        content:
          "An Indian engagement celebration for Sakshi and Abhishek. Join us for a day filled with joy, blessings, and togetherness.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState("yes");
  const [guestCount, setGuestCount] = useState("1");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="invitation-page">
      <article className="invitation-paper">
        <div className="invitation-content">
          <header className="invitation-opening text-center">
            <p className="font-display text-xl text-wine" lang="hi">
              ॥ श्री गणेशाय नमः ॥
            </p>
            <div className="mt-4 flex items-center justify-center gap-3 text-xs uppercase text-muted-foreground">
              <span className="h-px w-8 bg-antique-gold" />
              <span className="tracking-[0.18em]">With the blessings of our families</span>
              <span className="h-px w-8 bg-antique-gold" />
            </div>
          </header>

          <section aria-labelledby="couple-names" className="invitation-hero">
            <img
              src={toranImage}
              alt="A hand-painted marigold and jasmine toran beneath an ornate Indian arch"
              className="toran-illustration"
            />
            <div className="hero-shade" />
            <div className="hero-copy text-center">
              <p className="font-sans text-xs uppercase tracking-[0.24em] text-saffron">
                Engagement Ceremony
              </p>
              <h1 id="couple-names" className="mt-2 font-display text-5xl leading-[0.95] text-paper sm:text-6xl">
                Sakshi <span className="ampersand">&amp;</span> Abhishek
              </h1>
              <p className="mt-4 font-display text-lg italic text-paper/90 sm:text-xl">
                A new chapter, blessed by love
              </p>
            </div>
            <a className="hero-scroll" href="#invitation-details" aria-label="Scroll to invitation details">
              <ArrowDown aria-hidden="true" size={17} />
            </a>
          </section>

          <section className="welcome-section text-center" aria-labelledby="welcome-title">
            <Flower2 aria-hidden="true" className="mx-auto h-6 w-6 text-saffron" strokeWidth={1.4} />
            <h2 id="welcome-title" className="mt-3 font-display text-3xl text-wine sm:text-4xl">
              A joyful beginning
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              With hearts full of happiness, we invite you to join us as our families come together
              to celebrate the promise of a beautiful life ahead.
            </p>
          </section>

          <section
            id="invitation-details"
            className="event-section text-center"
            aria-labelledby="event-title"
          >
            <SectionHeading eyebrow="The celebration" title="Please join us" id="event-title" />
            <div className="event-details">
              <div className="event-detail">
                <CalendarDays aria-hidden="true" className="h-5 w-5 text-saffron" strokeWidth={1.6} />
                <p className="detail-label">Date</p>
                <p className="detail-value">To be shared soon</p>
                <p className="detail-note">We can’t wait to celebrate with you.</p>
              </div>
              <span aria-hidden="true" className="detail-rule" />
              <div className="event-detail">
                <Clock3 aria-hidden="true" className="h-5 w-5 text-saffron" strokeWidth={1.6} />
                <p className="detail-label">Time</p>
                <p className="detail-value">To be shared soon</p>
                <p className="detail-note">The festivities will begin together.</p>
              </div>
            </div>
          </section>

          <section className="venue-section text-center" aria-labelledby="venue-title">
            <SectionHeading eyebrow="A place to gather" title="The venue" id="venue-title" />
            <MapPin aria-hidden="true" className="mx-auto mt-5 h-6 w-6 text-saffron" strokeWidth={1.5} />
            <p className="mt-2 font-display text-2xl text-wine">Location details to follow</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              We’ll share the venue and directions as soon as they’re ready.
            </p>
          </section>

          <section className="rsvp-section text-center" aria-labelledby="rsvp-title">
            <SectionHeading eyebrow="Kindly reply" title="Will you celebrate with us?" id="rsvp-title" />
            {submitted ? (
              <div className="rsvp-confirmation" role="status">
                <span className="confirmation-mark">
                  <Check aria-hidden="true" size={18} />
                </span>
                <p className="mt-4 font-display text-2xl text-wine">Thank you, {guestName}.</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {attendance === "yes"
                    ? `We’re delighted you’ll celebrate with us${guestCount === "1" ? "." : ` with ${guestCount} guests.`}`
                    : "Your warm wishes mean so much to us."}
                </p>
              </div>
            ) : (
              <form className="rsvp-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="guest-name" className="field-label">
                    Your name
                  </label>
                  <Input
                    id="guest-name"
                    autoComplete="name"
                    maxLength={80}
                    onChange={(event) => setGuestName(event.target.value)}
                    placeholder="Name"
                    required
                    value={guestName}
                  />
                </div>
                <fieldset className="form-field">
                  <legend className="field-label">Your reply</legend>
                  <RadioGroup
                    aria-label="Your reply"
                    className="rsvp-options"
                    onValueChange={setAttendance}
                    value={attendance}
                  >
                    <label className="rsvp-option" htmlFor="attending-yes">
                      <RadioGroupItem id="attending-yes" value="yes" />
                      <span>Joyfully accepts</span>
                    </label>
                    <label className="rsvp-option" htmlFor="attending-no">
                      <RadioGroupItem id="attending-no" value="no" />
                      <span>Sends their regrets</span>
                    </label>
                  </RadioGroup>
                </fieldset>
                {attendance === "yes" && (
                  <div className="form-field">
                    <label htmlFor="guest-count" className="field-label">
                      Number of guests
                    </label>
                    <select
                      id="guest-count"
                      className="invite-select"
                      onChange={(event) => setGuestCount(event.target.value)}
                      value={guestCount}
                    >
                      {[1, 2, 3, 4, 5, 6].map((count) => (
                        <option key={count} value={String(count)}>
                          {count} {count === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <Button className="rsvp-submit" type="submit">
                  Send your reply <ArrowRight aria-hidden="true" />
                </Button>
              </form>
            )}
          </section>

          <footer className="invitation-footer text-center">
            <span className="footer-rule" />
            <p className="font-display text-2xl italic text-wine">With love, Sakshi &amp; Abhishek</p>
            <p className="mt-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
              Together with our families
            </p>
          </footer>
        </div>
      </article>
    </main>
  );
}

function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id: string;
}) {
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
