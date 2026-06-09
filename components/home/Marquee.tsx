import { Container } from "@/components/ui/primitives";

const RESTAURANTS = [
  "Savour Foods",
  "Krispo",
  "Froth Cafe",
  "NY-212",
  "Bundu Khan",
  "Chai Wala",
  "Tandoori Nights",
  "Karachi Broast",
  "The Patio",
  "Lahori Chatkhara",
  "Cafe Aylanto",
  "Burning Brownie",
];

export function Marquee() {
  return (
    <section className="border-y border-line bg-white py-12" aria-label="Trusted by restaurants">
      <Container>
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-muted">
          Trusted by restaurants across Pakistan
        </p>
      </Container>
      <div
        className="pause-on-hover relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="marquee marquee-slow gap-12">
          {[...RESTAURANTS, ...RESTAURANTS].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-ink/30 transition-colors hover:text-ink/60"
              aria-hidden={i >= RESTAURANTS.length ? true : undefined}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
