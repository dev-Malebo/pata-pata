import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { restaurant, signatures } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pata Pata · African restaurant, Maboneng" },
      {
        name: "description",
        content:
          "African cuisine and cocktails on Fox Street, Johannesburg. Outdoor seats, live music, dine-in, takeaway and delivery. Book on WhatsApp.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-xs font-medium tracking-widest text-clay uppercase">
            Maboneng Precinct · Johannesburg
          </p>
          <h1 className="mt-4 text-5xl text-ink md:text-6xl">The Joburg table, on Fox Street.</h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            African cooking and a proper bar, in a rustic-chic room with pavement tables and live music.
            Named for Miriam Makeba. Open from morning until late.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/visit"
              hash="book"
              className="tap inline-flex min-h-12 items-center bg-clay px-5 text-sm font-medium text-paper hover:bg-clay-deep"
            >
              Reserve a table
            </Link>
            <Link
              to="/menu"
              className="tap inline-flex min-h-12 items-center border border-ink px-5 text-sm font-medium text-ink hover:bg-ink hover:text-paper"
            >
              Read the menu
            </Link>
          </div>
        </div>
        <figure>
          <img
            src="/photos/oxtail.jpg"
            alt="Braised oxtail with pap, spinach and sweet potato"
            className="h-80 w-full object-cover md:h-96"
          />
          <figcaption className="mt-3 text-xs text-muted">
            GoGo’s oxtail, styled for the page — pap, greens, a long gravy.
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-line bg-paper-2">
        <dl className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-3">
          <div>
            <dt className="text-xs tracking-wide text-muted uppercase">Google</dt>
            <dd className="mt-1 font-display text-3xl text-ink">
              {restaurant.rating}
              <span className="ml-2 font-sans text-sm text-muted">from {restaurant.reviewCount}</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-wide text-muted uppercase">A table for one</dt>
            <dd className="mt-1 font-display text-3xl text-ink">{restaurant.price}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-wide text-muted uppercase">Service</dt>
            <dd className="mt-1 text-lg text-ink">Dine-in · Takeaway · Delivery</dd>
          </div>
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-widest text-clay uppercase">From the kitchen</p>
            <h2 className="mt-2 text-3xl text-ink md:text-4xl">What people order twice</h2>
          </div>
          <Link to="/menu" className="hidden min-h-11 items-center text-sm text-clay md:inline-flex">
            Full menu
          </Link>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {signatures.map((dish) => (
            <li key={dish.name} className="border border-line bg-paper">
              <img src={dish.image} alt={dish.alt} className="h-56 w-full object-cover" />
              <div className="flex items-baseline justify-between gap-4 px-4 py-4">
                <h3 className="text-2xl text-ink">{dish.name}</h3>
                <p className="font-medium text-clay tabular-nums">{dish.price}</p>
              </div>
              <p className="px-4 pb-5 text-sm text-muted">{dish.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <img
            src="/photos/terrace.jpg"
            alt="An empty pavement terrace at dusk, with wooden tables and warm bulbs"
            className="h-72 w-full object-cover md:h-96"
          />
          <div>
            <p className="text-xs font-medium tracking-widest text-paper uppercase">The room</p>
            <h2 className="mt-3 text-4xl">Pavement tables. A band when the night asks for one.</h2>
            <p className="mt-4 text-paper opacity-90">
              Sidewalk seats face Fox Street. Inside, the lights drop and the music comes up — jazz,
              Afro-soul, the occasional DJ. Come for lunch. Stay if the set is good.
            </p>
            <Link
              to="/about"
              className="tap mt-8 inline-flex min-h-12 items-center border border-paper px-5 text-sm font-medium text-paper hover:bg-paper hover:text-ink"
            >
              About the room
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-xs font-medium tracking-widest text-clay uppercase">Tonight</p>
          <h2 className="mt-2 text-4xl text-ink">286 Fox Street</h2>
          <p className="mt-4 text-muted">
            Jeppestown, inside the Maboneng Precinct. Doors at 08:00, last orders around 23:30. Live nights
            can run longer — send a message before you walk.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${restaurant.phoneTel}`}
              className="tap inline-flex min-h-12 items-center bg-clay px-5 text-sm font-medium text-paper hover:bg-clay-deep"
            >
              Call {restaurant.phoneDisplay}
            </a>
            <Link
              to="/visit"
              className="tap inline-flex min-h-12 items-center border border-ink px-5 text-sm font-medium"
            >
              Hours and map
            </Link>
          </div>
        </div>
        <img
          src="/photos/cocktail.jpg"
          alt="An amber cocktail with orange peel on a dark wooden bar"
          className="h-72 w-full object-cover"
        />
      </section>
    </SiteShell>
  );
}
