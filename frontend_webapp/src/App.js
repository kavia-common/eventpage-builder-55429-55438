import React, { useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import "./App.css";
import "./index.css";
import { apiConfig } from "./config";
import { CSVLink } from "./components/CSVLink";

// Simple in-memory store to simulate backend data
function useEventStore() {
  const [events, setEvents] = useState([
    {
      id: "welcome-2025",
      title: "Ocean Summit 2025",
      date: "2025-11-12",
      time: "10:00",
      location: "Marina Center, San Diego",
      description: "Dive into innovation with leaders across the blue economy.",
      brandColor: "#2563EB",
      bannerUrl: "",
    },
  ]);
  const [rsvps, setRsvps] = useState({
    "welcome-2025": [
      { id: "1", name: "Alex Rivera", email: "alex@example.com", attending: "Yes", guests: 1, notes: "" },
      { id: "2", name: "Taylor Kim", email: "taylor@example.com", attending: "No", guests: 0, notes: "Out of town" },
    ],
  });

  const addEvent = (evt) => {
    setEvents((prev) => [...prev, evt]);
  };

  const addRSVP = (eventId, rsvp) => {
    setRsvps((prev) => ({
      ...prev,
      [eventId]: [...(prev[eventId] || []), rsvp],
    }));
  };

  return { events, rsvps, addEvent, addRSVP };
}

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-basebg text-basetext">
      <Navbar />
      <main className="container mx-auto px-4 py-8">{children}</main>
      <Footer />
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/90 text-white grid place-content-center shadow-softer">🌀</div>
          <span className="font-semibold tracking-tight">EventPage Builder</span>
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/create" className="nav-link">Create Event</Link>
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <a href={apiConfig.DOCS_URL} target="_blank" rel="noreferrer" className="nav-link">Docs</a>
          <Link to="/rsvp/welcome-2025" className="btn btn-secondary">RSVP</Link>
        </div>
        <button className="md:hidden btn btn-ghost" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-100">
          <div className="px-4 py-3 flex flex-col gap-3 bg-white">
            <Link to="/" className="nav-link" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/create" className="nav-link" onClick={() => setOpen(false)}>Create Event</Link>
            <Link to="/dashboard" className="nav-link" onClick={() => setOpen(false)}>Dashboard</Link>
            <Link to="/rsvp/welcome-2025" className="btn btn-secondary" onClick={() => setOpen(false)}>RSVP</Link>
          </div>
        </div>
      )}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="container mx-auto px-4 py-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} EventPage Builder</span>
        <span>Ocean Professional Theme — Blue & Amber</span>
      </div>
    </footer>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-blue-500/10 to-gray-50 shadow-soft">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_25%_10%,#2563EB_0,transparent_50%),radial-gradient(circle_at_75%_30%,#F59E0B_0,transparent_50%)]"></div>
      <div className="relative px-6 py-16 md:px-12 md:py-20">
        <div className="max-w-3xl">
          <div className="badge badge-success mb-4">New</div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-basetext">
            Create branded event pages and collect RSVPs effortlessly
          </h1>
          <p className="mt-4 text-gray-600">
            Build modern event pages with a clean, minimalist style. Share your RSVP link, track attendees, and export your list in one click.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/create" className="btn btn-primary">Create an Event</Link>
            <Link to="/dashboard" className="btn btn-ghost">Go to Dashboard</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Home({ events }) {
  return (
    <Layout>
      <Hero />
      <section className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Upcoming Events</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((evt) => (
            <div key={evt.id} className="card p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{evt.title}</h3>
                <span className="badge badge-success">Open</span>
              </div>
              <p className="mt-2 text-gray-600">{evt.description}</p>
              <div className="mt-3 text-sm text-gray-500">
                <div>{evt.date} at {evt.time}</div>
                <div>{evt.location}</div>
              </div>
              <div className="mt-4 flex gap-2">
                <Link to={`/rsvp/${evt.id}`} className="btn btn-secondary">RSVP</Link>
                <Link to={`/event/${evt.id}`} className="btn btn-ghost">View</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

function EventView({ events }) {
  const { id } = useParams();
  const event = useMemo(() => events.find((e) => e.id === id), [events, id]);
  if (!event) {
    return (
      <Layout>
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Event not found</h2>
          <p className="text-gray-600 mt-2">The event you are looking for does not exist.</p>
          <Link to="/" className="btn btn-primary mt-4">Go Home</Link>
        </div>
      </Layout>
    );
  }
  return (
    <Layout>
      <div className="card overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-500/10 to-gray-50" />
        <div className="p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold">{event.title}</h1>
          <p className="mt-2 text-gray-600">{event.description}</p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
            <Info label="Date" value={event.date} />
            <Info label="Time" value={event.time} />
            <Info label="Location" value={event.location} />
          </div>
          <Link to={`/rsvp/${event.id}`} className="btn btn-secondary mt-6">Submit RSVP</Link>
        </div>
      </div>
    </Layout>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-lg border border-gray-200 p-3 bg-white">
      <div className="text-gray-500 text-xs">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  );
}

function CreateEvent({ onCreate }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    id: "",
    date: "",
    time: "",
    location: "",
    description: "",
    brandColor: "#2563EB",
    bannerUrl: ""
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title) errs.title = "Title is required";
    if (!form.id) errs.id = "URL slug is required";
    if (!/^[a-z0-9-]+$/.test(form.id)) errs.id = "Slug must be lowercase letters, numbers, or hyphens";
    if (!form.date) errs.date = "Date is required";
    if (!form.time) errs.time = "Time is required";
    if (!form.location) errs.location = "Location is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const event = { ...form };
    onCreate(event);
    navigate(`/event/${event.id}`);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto card p-6 md:p-8">
        <h1 className="text-2xl font-semibold">Create Event</h1>
        <p className="text-gray-600 mt-1">Define your event details and generate a branded page.</p>
        <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-4">
          <Field label="Title" error={errors.title}>
            <input className="input" name="title" value={form.title} onChange={handleChange} placeholder="e.g., Product Launch" />
          </Field>
          <Field label="URL Slug" hint="Lowercase letters, numbers, and hyphens only" error={errors.id}>
            <input className="input" name="id" value={form.id} onChange={handleChange} placeholder="e.g., product-launch-2025" />
          </Field>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Date" error={errors.date}>
              <input type="date" className="input" name="date" value={form.date} onChange={handleChange} />
            </Field>
            <Field label="Time" error={errors.time}>
              <input type="time" className="input" name="time" value={form.time} onChange={handleChange} />
            </Field>
          </div>
          <Field label="Location" error={errors.location}>
            <input className="input" name="location" value={form.location} onChange={handleChange} placeholder="e.g., Main Hall, HQ" />
          </Field>
          <Field label="Description">
            <textarea className="input" rows="4" name="description" value={form.description} onChange={handleChange} placeholder="What is this event about?" />
          </Field>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Brand Color">
              <input type="color" className="input p-1 h-10" name="brandColor" value={form.brandColor} onChange={handleChange} />
            </Field>
            <Field label="Banner Image URL" hint="Optional">
              <input className="input" name="bannerUrl" value={form.bannerUrl} onChange={handleChange} placeholder="https://..." />
            </Field>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn btn-primary">Create Event</button>
            <Link to="/" className="btn btn-ghost">Cancel</Link>
          </div>
        </form>
      </div>
    </Layout>
  );
}

function Field({ label, hint, error, children }) {
  return (
    <label className="block">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">{label}</span>
        {hint && <span className="text-xs text-gray-500">{hint}</span>}
      </div>
      <div className="mt-1">{children}</div>
      {error && <div className="text-xs text-error mt-1">{error}</div>}
    </label>
  );
}

function RSVPForm({ events, onRSVP }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === id);
  const [form, setForm] = useState({
    name: "",
    email: "",
    attending: "Yes",
    guests: 0,
    notes: ""
  });
  const [errors, setErrors] = useState({});
  if (!event) {
    return (
      <Layout>
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Event not found</h2>
          <Link to="/" className="btn btn-primary mt-4">Go Home</Link>
        </div>
      </Layout>
    );
  }

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "guests" ? Number(value) : value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = "Name is required";
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Valid email required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onRSVP(event.id, { id: String(Date.now()), ...form });
    navigate("/dashboard");
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto card overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-blue-500/10 to-gray-50" />
        <div className="p-6 md:p-8">
          <h1 className="text-2xl font-semibold">RSVP: {event.title}</h1>
          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            <Field label="Full Name" error={errors.name}>
              <input className="input" name="name" value={form.name} onChange={onChange} placeholder="Your name" />
            </Field>
            <Field label="Email" error={errors.email}>
              <input className="input" type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Attending">
                <select className="input" name="attending" value={form.attending} onChange={onChange}>
                  <option>Yes</option>
                  <option>No</option>
                  <option>Maybe</option>
                </select>
              </Field>
              <Field label="Guests">
                <input className="input" type="number" min="0" name="guests" value={form.guests} onChange={onChange} />
              </Field>
            </div>
            <Field label="Notes (optional)">
              <textarea className="input" rows="3" name="notes" value={form.notes} onChange={onChange} placeholder="Dietary restrictions, etc." />
            </Field>
            <div className="flex gap-3">
              <button type="submit" className="btn btn-secondary">Submit RSVP</button>
              <Link to={`/event/${event.id}`} className="btn btn-ghost">Back</Link>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

function Dashboard({ events, rsvps }) {
  const [selected, setSelected] = useState(events[0]?.id || "");
  const rows = rsvps[selected] || [];

  const csvData = useMemo(() => {
    return [
      ["Event ID", "Name", "Email", "Attending", "Guests", "Notes"],
      ...rows.map(r => [selected, r.name, r.email, r.attending, r.guests, r.notes])
    ];
  }, [rows, selected]);

  return (
    <Layout>
      <div className="card p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
            <p className="text-gray-600">View and export RSVP lists.</p>
          </div>
          <div className="flex items-center gap-2">
            <select className="input" value={selected} onChange={(e) => setSelected(e.target.value)}>
              {events.map((e) => (
                <option key={e.id} value={e.id}>{e.title}</option>
              ))}
            </select>
            <CSVLink filename={`rsvps-${selected}.csv`} data={csvData} className="btn btn-primary">
              Export CSV
            </CSVLink>
          </div>
        </div>

        <div className="mt-6 overflow-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2 pr-3">Name</th>
                <th className="py-2 pr-3">Email</th>
                <th className="py-2 pr-3">Attending</th>
                <th className="py-2 pr-3">Guests</th>
                <th className="py-2 pr-3">Notes</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-6 text-center text-gray-500">No RSVPs yet.</td>
                </tr>
              )}
              {rows.map((r) => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="py-2 pr-3 font-medium">{r.name}</td>
                  <td className="py-2 pr-3 text-gray-600">{r.email}</td>
                  <td className="py-2 pr-3">
                    <span className="badge badge-success">{r.attending}</span>
                  </td>
                  <td className="py-2 pr-3">{r.guests}</td>
                  <td className="py-2 pr-3 text-gray-600">{r.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

// PUBLIC_INTERFACE
function App() {
  /**
   * This SPA renders a homepage, event creation form, event view, RSVP form, and an admin dashboard.
   * Data is kept in local state for now. Future API base URL and keys are in config.js.
   */
  const store = useEventStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home events={store.events} />} />
        <Route path="/create" element={<CreateEvent onCreate={store.addEvent} />} />
        <Route path="/event/:id" element={<EventView events={store.events} />} />
        <Route path="/rsvp/:id" element={<RSVPForm events={store.events} onRSVP={store.addRSVP} />} />
        <Route path="/dashboard" element={<Dashboard events={store.events} rsvps={store.rsvps} />} />
        <Route path="*" element={
          <Layout>
            <div className="card p-6">
              <h2 className="text-xl font-semibold">Page not found</h2>
              <Link to="/" className="btn btn-primary mt-4">Go Home</Link>
            </div>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
