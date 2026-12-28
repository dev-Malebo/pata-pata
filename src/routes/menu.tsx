import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { menu } from "@/lib/content";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu · Pata Pata" },
      {
        name: "description",
        content:
          "Starters, pot food, the hanging seafood kebab, burgers, sides and dessert at Pata Pata on Fox Street.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [query, setQuery] = useState("");
  const [section, setSection] = useState("all");
  const needle = query.trim().toLowerCase();

  const visible = useMemo(() => {
    return menu
      .filter((group) => section === "all" || group.id === section)
      .map((group) => ({
        ...group,
        dishes: group.dishes.filter((dish) => {
          if (!needle) return true;
          return `${dish.name} ${dish.detail}`.toLowerCase().includes(needle);
        }),
      }))
      .filter((group) => group.dishes.length > 0);
  }, [needle, section]);

  return (
    <SiteShell>
      <PageIntro
        eyebrow="The board"
        title="Eat first. Argue about the music after."
        lede="Prices are from the printed menus in the room. They move. If you are booking a table of more than six, ask us to confirm the board."
      />
      <div className="sticky top-16 z-30 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-3 md:flex-row md:items-center">
          <label className="sr-only" htmlFor="menu-search">
            Search the menu
          </label>
          <input
            id="menu-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search dishes"
            className="min-h-11 w-full border border-line bg-paper px-3 text-sm text-ink outline-none focus:border-clay md:max-w-xs"
          />
          <div className="flex gap-2 overflow-x-auto" role="tablist" aria-label="Menu sections">
            <FilterChip active={section === "all"} onClick={() => setSection("all")} label="All" />
            {menu.map((group) => (
              <FilterChip
                key={group.id}
                active={section === group.id}
                onClick={() => setSection(group.id)}
                label={group.title}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 py-12">
        {visible.length === 0 ? (
          <p className="text-muted">Nothing matches that. Try oxtail, pap, or burger.</p>
        ) : (
          <div className="space-y-14">
            {visible.map((group) => (
              <section key={group.id} id={group.id}>
                <h2 className="text-3xl text-ink">{group.title}</h2>
                <p className="mt-2 max-w-xl text-sm text-muted">{group.lede}</p>
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {group.dishes.map((dish) => (
                    <li key={dish.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                      <div>
                        <p className="text-lg text-ink">
                          {dish.name}
                          {dish.popular ? (
                            <span className="ml-2 align-middle text-xs font-medium tracking-wide text-clay uppercase">
                              Asked for
                            </span>
                          ) : null}
                        </p>
                        <p className="mt-1 text-sm text-muted">{dish.detail}</p>
                      </div>
                      <p className="font-medium text-ink tabular-nums sm:text-right">{dish.price}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <section className="mt-16 grid gap-8 border border-line bg-paper-2 p-6 md:grid-cols-5 md:p-8">
          <div className="md:col-span-3">
            <h2 className="text-3xl text-ink">The bar</h2>
            <p className="mt-3 text-muted">
              Cocktails, with the Shaken Tacila the one guests name. Whisky, gin, vodka, rum and tequila by
              the pour. Local beer. South African wine by the glass and the bottle. Coffee runs from espresso
              to cappuccino, and the tea list includes rooibos.
            </p>
            <p className="mt-3 text-sm text-muted">
              Drink prices live on the bar board, not here — they change with the bottle.
            </p>
          </div>
          <img
            src="/photos/cocktail.jpg"
            alt="Amber cocktail with orange peel"
            className="h-56 w-full object-cover md:col-span-2"
          />
        </section>
      </div>
    </SiteShell>
  );
}

function FilterChip({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`tap min-h-11 shrink-0 px-3 text-sm ${
        active ? "bg-ink text-paper" : "bg-paper-2 text-ink"
      }`}
    >
      {label}
    </button>
  );
}
