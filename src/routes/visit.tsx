import { useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { restaurant, whatsappHref } from "@/lib/content";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit · Pata Pata" },
      {
        name: "description",
        content:
          "286 Fox Street, Jeppestown. Call 079 089 3676 or WhatsApp Pata Pata to reserve. Open daily 08:00–23:30. Friday hours might differ.",
      },
    ],
  }),
  component: VisitPage,
});

const times: string[] = [];
for (let minutes = 8 * 60; minutes <= 23 * 60; minutes += 30) {
  const hour = Math.floor(minutes / 60);
  const min = minutes % 60;
  times.push(`${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`);
}

function VisitPage() {
  return (
    <SiteShell>
      <PageIntro
        eyebrow="Fox Street"
        title="Come in, or send a message first."
        lede="A table is confirmed by a person, not by this page. The form opens WhatsApp with your details filled in."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-2 md:py-20">
        <section>
          <h2 className="text-3xl text-ink">Find the door</h2>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="text-xs tracking-wide text-muted uppercase">Address</dt>
              <dd className="mt-1 text-base text-ink">{restaurant.address}</dd>
              <dd className="text-muted">{restaurant.area}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-wide text-muted uppercase">Phone and WhatsApp</dt>
              <dd className="mt-1">
                <a className="text-base text-clay" href={`tel:${restaurant.phoneTel}`}>
                  {restaurant.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-wide text-muted uppercase">Hours</dt>
              <dd className="mt-2">
                <ul className="divide-y divide-line border-y border-line">
                  {restaurant.hours.map((row) => (
                    <li key={row.day} className="flex justify-between gap-4 py-2">
                      <span>{row.day}</span>
                      <span className="text-right text-muted">
                        <span className="tabular-nums">{row.time}</span>
                        {"note" in row && row.note ? (
                          <span className="mt-0.5 block text-xs">{row.note}</span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-muted">
                  Hours follow the Google listing. Friday can shift. A live set can push the night later.
                </p>
              </dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={restaurant.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="tap inline-flex min-h-11 items-center border border-ink px-4 text-sm font-medium"
            >
              Directions
            </a>
            <a
              href={restaurant.deliveryUrl}
              target="_blank"
              rel="noreferrer"
              className="tap inline-flex min-h-11 items-center border border-ink px-4 text-sm font-medium"
            >
              Order delivery
            </a>
          </div>
          <iframe
            title="Map showing 286 Fox Street, Jeppestown"
            src={restaurant.mapsEmbed}
            className="mt-8 h-72 w-full border border-line"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
        <BookingForm />
      </div>
    </SiteShell>
  );
}

function BookingForm() {
  const [name, setName] = useState("");
  const [party, setParty] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Add a name so the floor knows who to ask for.");
      return;
    }
    if (!date) {
      setError("Choose a date.");
      return;
    }
    setError("");
    const message = [
      "Table request for Pata Pata",
      `Name: ${name.trim()}`,
      `Party: ${party}`,
      `Date: ${date}`,
      `Time: ${time}`,
      note.trim() ? `Note: ${note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="book" className="scroll-mt-24 border border-line bg-paper-2 p-6 md:p-8">
      <h2 className="text-3xl text-ink">Reserve</h2>
      <p className="mt-2 text-sm text-muted">
        This does not hold the table. It opens a WhatsApp chat to {restaurant.phoneDisplay} with your request.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
        <Field label="Name" id="name">
          <input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="People" id="party">
            <select
              id="party"
              value={party}
              onChange={(event) => setParty(event.target.value)}
              className={inputClass}
            >
              {Array.from({ length: 12 }, (_, index) => String(index + 1)).map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Time" id="time">
            <select
              id="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              className={inputClass}
            >
              {times.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Date" id="date">
          <input
            id="date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Note" id="note">
          <textarea
            id="note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            placeholder="Outside table, a birthday, a high chair"
            className={inputClass}
          />
        </Field>
        {error ? (
          <p role="alert" className="text-sm text-clay">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          className="tap inline-flex min-h-12 w-full items-center justify-center bg-clay text-sm font-medium text-paper hover:bg-clay-deep"
        >
          Send on WhatsApp
        </button>
      </form>
    </section>
  );
}

const inputClass =
  "mt-1 min-h-11 w-full border border-line bg-paper px-3 text-sm text-ink outline-none focus:border-clay";

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={id} className="block text-sm text-ink">
      {label}
      {children}
    </label>
  );
}
