import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "The room · Pata Pata" },
      {
        name: "description",
        content:
          "Pata Pata is a restaurant, bar and live-music room on Fox Street in Maboneng, named after Miriam Makeba.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <PageIntro
        eyebrow="A short review"
        title="A room that feeds you, then keeps you."
        lede="Pata Pata is one of the precinct’s easier pleasures: a serious plate, a pavement table, and a night that can turn musical without an invitation."
      />
      <article className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="space-y-5 text-lg md:col-span-2">
            <p>
              The name is Miriam Makeba’s. The address is 286 Fox Street, Jeppestown, in the Maboneng Precinct —
              the inner-city strip where galleries, studios and restaurants share a pavement. Pata Pata has sat
              in that mix long enough to feel like a fixture rather than a concept.
            </p>
            <p>
              The kitchen cooks an Afro-inspired Joburg menu. Not a costume of the continent: the plates people
              actually reorder. Mogodu. Tripe and trotters. Umleqwa chicken. GoGo’s oxtail, braised until the
              gravy is the point. A seafood hanging kebab. A burger with the house sauce if you want something
              that does not need explaining. Pap, chakalaka, creamed spinach.
            </p>
            <p>
              The room is rustic-chic in the useful sense. Wood, warm light, enough noise to feel occupied,
              outdoor seats when the weather is kind. After dark the music matters as much as the menu. Jazz,
              Afro-soul, DJ sets. Weekends fill up. A message ahead is the polite way to arrive.
            </p>
            <p>
              On Google the house sits at 4.1 from 2,147 reviews, with most tables landing between R200 and
              R400 a person. Dine-in, takeaway and delivery are all part of the offer. It is a restaurant you
              can plan, and also one you can fall into on the way somewhere else.
            </p>
          </div>
          <aside className="h-fit border border-line bg-paper-2 p-6">
            <h2 className="font-display text-2xl text-ink">In one sitting</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>Come hungry. The pot food is the reason, the grill is the occasion.</li>
              <li>Sit outside if you want Fox Street. Sit inside if a band is on.</li>
              <li>The Shaken Tacila is the cocktail guests mention by name.</li>
              <li>Lunch can become a night. That is not an accident.</li>
            </ul>
            <Link
              to="/visit"
              hash="book"
              className="tap mt-6 inline-flex min-h-11 items-center bg-clay px-4 text-sm font-medium text-paper"
            >
              Ask for a table
            </Link>
          </aside>
        </div>

        <figure className="mt-14">
          <img
            src="/photos/terrace.jpg"
            alt="Pavement tables and warm bulbs at dusk"
            className="h-80 w-full object-cover md:h-96"
          />
          <figcaption className="mt-3 text-xs text-muted">
            The pavement idea: wooden tables, warm bulbs, Fox Street going past. A study, not a snapshot of one
            evening.
          </figcaption>
        </figure>

        <section className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Eat",
              copy: "South African and broader African plates, from tripe to a hanging kebab of prawn and calamari.",
            },
            {
              title: "Drink",
              copy: "Cocktails, local beer and a South African wine list. Coffee and rooibos if the night is still early.",
            },
            {
              title: "Listen",
              copy: "Live jazz and Afro-soul, plus DJ nights. The room is built for staying, not for a quick turn.",
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-clay pt-4">
              <h2 className="text-2xl text-ink">{item.title}</h2>
              <p className="mt-2 text-sm text-muted">{item.copy}</p>
            </div>
          ))}
        </section>
      </article>
    </SiteShell>
  );
}
