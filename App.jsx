
import { useState, useEffect } from "react";
import "./App.css";
import Organiser from "./organiser";

const events = [
  {
    id: 1,
    title: "Lagos Tech Summit 2026",
    category: "Technology",
    date: "December 20, 2026",
    time: "10:00 AM",
    location: "Landmark Centre, Lagos",
    price: 15000,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
    description:
      "Join innovators, developers and technology enthusiasts for a day of insightful conversations, networking and exciting ideas shaping the future of technology."
  },
  {
    id: 2,
    title: "Ibadan Palms Live",
    category: "Music",
    date: "December 22, 2026",
    time: "6:00 PM",
    location: "Palms Shopping Mall, Ibadan",
    price: 8000,
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900",
    description:
      "Experience an unforgettable evening of live music, performances and entertainment."
  },
  {
    id: 3,
    title: "Abuja Founders Forum",
    category: "Business",
    date: "December 27, 2026",
    time: "9:00 AM",
    location: "Transcorp Hilton, Abuja",
    price: 12000,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
    description:
      "Connect with founders, entrepreneurs and professionals building the next generation of businesses."
  },
  {
    id: 4,
    title: "Lagos Art & Culture Fair",
    category: "Arts",
    date: "December 29, 2026",
    time: "11:00 AM",
    location: "Victoria Island, Lagos",
    price: 5000,
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=900",
    description:
      "Explore creative works, meet artists and celebrate the richness of African art and culture."
  },
  {
    id: 5,
    title: "Rooftop Jazz Evening",
    category: "Music",
    date: "January 5, 2027",
    time: "5:00 PM",
    location: "Victoria Island, Lagos",
    price: 10000,
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900",
    description:
      "Enjoy an evening of smooth jazz, great company and beautiful city views."
  },
  {
    id: 6,
    title: "Northern AI & Cloud Conference",
    category: "Technology",
    date: "January 12, 2027",
    time: "9:00 AM",
    location: "Kano, Nigeria",
    price: 7000,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900",
    description:
      "Discover new ideas in artificial intelligence, cloud computing and the future of digital innovation."
  }
];

const categories = ["All", "Technology", "Music", "Business", "Arts"];

function getSavedTickets() {
  try {
    return JSON.parse(localStorage.getItem("gatherpoint-tickets")) || [];
  } catch {
    return [];
  }
}

function Header({ page, setPage }) {
  return (
    <header className="site-header">
      <button className="brand" onClick={() => setPage("home")}>
        <span className="brand-icon">G</span>
        <span>Gather<span className="brand-accent">Point</span></span>
      </button>

      <nav className="main-nav">
        <button
          className={page === "home" ? "active" : ""}
          onClick={() => setPage("home")}
        >
          Explore Events
        </button>
        <button
          className={page === "tickets" ? "active" : ""}
          onClick={() => setPage("tickets")}
        >
          My Tickets
        </button>
      </nav>
<div className="header-actions">
  <button
    className="header-button"
    onClick={() => setPage("tickets")}
  >
    My Account
  </button>

  <button
    className="header-button"
    onClick={() => setPage("organiser")}
  >
    Organiser Portal
  </button>
</div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="brand">
        <span className="brand-icon">G</span>
        <span>Gather<span className="brand-accent">Point</span></span>
      </div>
      <p>Discover events. Make memories.</p>
      <p>© 2026 GatherPoint. All rights reserved.</p>
    </footer>
  );
}

function EventCard({ event, onSelect }) {
  return (
    <article className="event-card">
      <button className="event-image-button" onClick={onSelect}>
        <img src={event.image} alt={event.title} className="event-image" />
        <span className="event-category">{event.category}</span>
      </button>

      <div className="event-card-content">
        <p className="event-date">{event.date}</p>
        <h3>{event.title}</h3>
        <p className="event-location">📍 {event.location}</p>
        <div className="event-card-bottom">
          <strong>₦{event.price.toLocaleString()}</strong>
          <button className="text-button" onClick={onSelect}>
            View event →
          </button>
        </div>
      </div>
    </article>
  );
}

function HomePage({ onSelect }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main>
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">YOUR NEXT EXPERIENCE STARTS HERE</span>
          <h1>Discover events.<br />Create memories.</h1>
          <p>
            Find exciting events happening around you and book your next
            unforgettable experience.
          </p>

          <div className="hero-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search events or locations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })}>
              Search
            </button>
          </div>
        </div>
      </section>

      <section className="events-section" id="events">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR NEXT EXPERIENCE</span>
            <h2>Explore events</h2>
            <p>Discover experiences worth looking forward to.</p>
          </div>
        </div>

        <div className="category-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "filter active-filter" : "filter"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="events-grid">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onSelect={() => onSelect(event)}
              />
            ))
          ) : (
            <p className="empty-message">No events found. Try another search.</p>
          )}
        </div>
      </section>
    </main>
  );
}

function EventDetails({ event, onBack, onBook }) {
  return (
    <main className="page-container">
      <button className="back-button" onClick={onBack}>← Back to events</button>

      <div className="details-layout">
        <div className="details-main">
          <img src={event.image} alt={event.title} className="details-image" />
          <span className="event-category details-category">{event.category}</span>
          <h1>{event.title}</h1>
          <p className="details-description">{event.description}</p>

          <div className="details-information">
            <div><span>📅 Date</span><strong>{event.date}</strong></div>
            <div><span>🕒 Time</span><strong>{event.time}</strong></div>
            <div><span>📍 Location</span><strong>{event.location}</strong></div>
          </div>
        </div>

        <aside className="booking-card">
          <span className="eyebrow">TICKETS</span>
          <h2>₦{event.price.toLocaleString()}</h2>
          <p>Starting price per ticket</p>
          <div className="booking-divider" />
          <p>Get your ticket and secure your spot at this event.</p>
          <button className="primary-button full-button" onClick={onBook}>
            Register for event →
          </button>
        </aside>
      </div>
    </main>
  );
}

function BookingPage({ event, onBack, onConfirm }) {
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const total = event.price * quantity;

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please complete all the required fields.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    onConfirm({
      event,
      name,
      email,
      phone,
      quantity,
      total
    });
  }

  return (
    <main className="page-container">
      <button className="back-button" onClick={onBack}>← Back to event</button>

      <div className="booking-page-layout">
        <form className="registration-form" onSubmit={handleSubmit}>
          <span className="eyebrow">REGISTRATION</span>
          <h1>Complete your booking</h1>
          <p>Enter your details to reserve your ticket.</p>

          <label htmlFor="attendee-name">Full name</label>
          <input
            id="attendee-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
          />

          <label htmlFor="attendee-email">Email address</label>
          <input
            id="attendee-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />

          <label htmlFor="attendee-phone">Phone number</label>
          <input
            id="attendee-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
          />

          <label>Number of tickets</label>
          <div className="quantity-control">
            <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
            <strong>{quantity}</strong>
            <button type="button" onClick={() => setQuantity(Math.min(5, quantity + 1))}>+</button>
          </div>
          <p className="helper-text">You can reserve up to 5 tickets per booking.</p>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="primary-button full-button">
            Confirm registration →
          </button>
        </form>

        <aside className="booking-card order-summary">
          <span className="eyebrow">ORDER SUMMARY</span>
          <img src={event.image} alt={event.title} className="summary-image" />
          <h3>{event.title}</h3>
          <p>{event.date}</p>
          <p>{event.location}</p>
          <div className="booking-divider" />
          <div className="summary-row">
            <span>Ticket price</span>
            <strong>₦{event.price.toLocaleString()}</strong>
          </div>
          <div className="summary-row">
            <span>Quantity</span>
            <strong>{quantity}</strong>
          </div>
          <div className="booking-divider" />
          <div className="summary-row total-row">
            <strong>Total</strong>
            <strong>₦{total.toLocaleString()}</strong>
          </div>
          <p className="helper-text">Demo registration — no real payment is collected.</p>
        </aside>
      </div>
    </main>
  );
}

function ConfirmationPage({ ticket, onTickets, onHome }) {
  return (
    <main className="page-container confirmation-page">
      <div className="success-icon">✓</div>
      <span className="eyebrow">REGISTRATION COMPLETE</span>
      <h1>Your ticket is confirmed!</h1>
      <p className="confirmation-description">
        Your registration was successful. Here are your ticket details.
      </p>

      <div className="digital-ticket">
        <div className="ticket-top">
          <div>
            <span className="eyebrow">GATHERPOINT TICKET</span>
            <h2>{ticket.event.title}</h2>
          </div>
          <span className="confirmed-label">Confirmed</span>
        </div>

        <div className="ticket-information">
          <div><span>Attendee</span><strong>{ticket.name}</strong></div>
          <div><span>Date</span><strong>{ticket.event.date}</strong></div>
          <div><span>Time</span><strong>{ticket.event.time}</strong></div>
          <div><span>Venue</span><strong>{ticket.event.location}</strong></div>
          <div><span>Tickets</span><strong>{ticket.quantity}</strong></div>
        </div>

        <div className="ticket-code">
          <span>YOUR TICKET CODE</span>
          <strong>{ticket.code}</strong>
        </div>
      </div>

      <div className="confirmation-actions">
        <button className="primary-button" onClick={onTickets}>View my tickets</button>
        <button className="secondary-button" onClick={onHome}>Explore more events</button>
      </div>
    </main>
  );
}

function MyTickets({ tickets, onHome }) {
  return (
    <main className="page-container">
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR BOOKINGS</span>
          <h1>My tickets</h1>
          <p>Keep track of your registered events.</p>
        </div>
        <button className="primary-button" onClick={onHome}>Explore events</button>
      </div>

      {tickets.length > 0 ? (
        <div className="ticket-list">
          {tickets.map((ticket) => (
            <article className="saved-ticket" key={ticket.code}>
              <img src={ticket.event.image} alt={ticket.event.title} />
              <div className="saved-ticket-info">
                <span className="confirmed-label">Confirmed</span>
                <h3>{ticket.event.title}</h3>
                <p>{ticket.event.date} · {ticket.event.time}</p>
                <p>{ticket.event.location}</p>
                <strong>Ticket code: {ticket.code}</strong>
                <p>{ticket.quantity} ticket(s)</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-tickets">
          <div className="empty-ticket-icon">▤</div>
          <h2>No tickets yet</h2>
          <p>Your registered events will appear here.</p>
          <button className="primary-button" onClick={onHome}>Discover events</button>
        </div>
      )}
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentTicket, setCurrentTicket] = useState(null);
  const [tickets, setTickets] = useState(getSavedTickets);

  useEffect(() => {
    localStorage.setItem("gatherpoint-tickets", JSON.stringify(tickets));
  }, [tickets]);

  function selectEvent(event) {
    setSelectedEvent(event);
    setPage("details");
    window.scrollTo(0, 0);
  }

  function goTo(nextPage) {
    setPage(nextPage);
    window.scrollTo(0, 0);
  }

  function confirmBooking(details) {
    const ticket = {
      ...details,
      code: `GP-${Date.now().toString().slice(-8)}`
    };

    setTickets((previous) => [ticket, ...previous]);
    setCurrentTicket(ticket);
    goTo("confirmation");
  }

return (
  <>
    {page === "organiser" ? (
      <>
        <button
          className="back-button"
          onClick={() => goTo("home")}
        >
          ← Back to public site
        </button>
        <Organiser />
      </>
    ) : (
      <>
        <Header page={page} setPage={goTo} />

      {page === "home" && (
        <HomePage onSelect={selectEvent} />
      )}

      {page === "details" && selectedEvent && (
        <EventDetails
          event={selectedEvent}
          onBack={() => goTo("home")}
          onBook={() => goTo("booking")}
        />
      )}

      {page === "booking" && selectedEvent && (
        <BookingPage
          event={selectedEvent}
          onBack={() => goTo("details")}
          onConfirm={confirmBooking}
        />
      )}

      {page === "confirmation" && currentTicket && (
        <ConfirmationPage
          ticket={currentTicket}
          onTickets={() => goTo("tickets")}
          onHome={() => goTo("home")}
        />
      )}

      {page === "tickets" && (
        <MyTickets
          tickets={tickets}
          onHome={() => goTo("home")}
        />
      )}

           <Footer />
      </>
    )}
  </>
  );
}