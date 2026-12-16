
import { useState } from "react";
import "./organiser.css";

const initialAttendees = [
  { name: "Chinedu Okafor", email: "chinedu.okafor@techlagos.ng", ticket: "VIP Pass", code: "GP-LTS-2026-8492", status: "Confirmed" },
  { name: "Amina Bello", email: "amina.bello@email.com", ticket: "Regular Pass", code: "GP-LTS-2026-7310", status: "Checked In" },
  { name: "David Johnson", email: "david.j@email.com", ticket: "Early Bird", code: "GP-LTS-2026-6218", status: "Confirmed" },
  { name: "Ngozi Eze", email: "ngozi.eze@email.com", ticket: "VIP Pass", code: "GP-LTS-2026-5021", status: "Confirmed" },
  { name: "Tobi Williams", email: "tobi.w@email.com", ticket: "Regular Pass", code: "GP-LTS-2026-4190", status: "Cancelled" }
];

const initialEvents = [
  { name: "Lagos Tech Summit 2026", date: "December 20, 2026", venue: "Landmark Centre, Lagos", status: "Published", sold: 366 },
  { name: "Abuja Founders Forum", date: "December 27, 2026", venue: "Transcorp Hilton, Abuja", status: "Published", sold: 214 },
  { name: "Ibadan Palms Live", date: "December 22, 2026", venue: "Palms Mall, Ibadan", status: "Draft", sold: 0 }
];

const navigation = [
  ["Overview", "dashboard"],
  ["Events", "events"],
  ["Tickets", "tickets"],
  ["Attendees", "attendees"],
  ["Check-in", "checkin"],
  ["Reports", "reports"]
];

export default function Organiser() {
  const [screen, setScreen] = useState("dashboard");
  const [events, setEvents] = useState(initialEvents);
  const [attendees, setAttendees] = useState(initialAttendees);
  const [search, setSearch] = useState("");
  const [ticketCode, setTicketCode] = useState("GP-LTS-2026-8492");
  const [scanState, setScanState] = useState("ready");
  const [eventName, setEventName] = useState("");
  const [venue, setVenue] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [ticketName, setTicketName] = useState("Regular Pass");
  const [ticketPrice, setTicketPrice] = useState("5000");
  const [ticketLimit, setTicketLimit] = useState("100");
  const [notice, setNotice] = useState("");

  const checkedIn = attendees.filter(a => a.status === "Checked In").length;
  const registered = attendees.filter(a => a.status !== "Cancelled").length;

  function createEvent(e) {
    e.preventDefault();
    if (!eventName.trim() || !venue.trim() || !eventDate) {
      setNotice("Please complete all event details.");
      return;
    }
    setEvents(prev => [
      ...prev,
      { name: eventName, date: eventDate, venue, status: "Draft", sold: 0 }
    ]);
    setEventName("");
    setVenue("");
    setEventDate("");
    setNotice("Event created successfully.");
    setScreen("events");
  }

  function verifyTicket() {
    const attendee = attendees.find(a =>
      a.code.toLowerCase() === ticketCode.trim().toLowerCase()
    );

    if (!attendee || attendee.status === "Cancelled") {
      setScanState("invalid");
    } else if (attendee.status === "Checked In") {
      setScanState("already");
    } else {
      setScanState("valid");
    }
  }

  function confirmCheckIn() {
    const attendee = attendees.find(a => a.code === ticketCode.trim());
    if (!attendee || attendee.status !== "Confirmed") {
      setScanState("invalid");
      return;
    }
    setAttendees(prev => prev.map(a =>
      a.code === ticketCode.trim()
        ? { ...a, status: "Checked In" }
        : a
    ));
    setScanState("success");
  }

  function addTicket(e) {
    e.preventDefault();
    setNotice(`${ticketName} ticket category saved.`);
  }

  function exportAttendees() {
    const rows = [
      ["Name", "Email", "Ticket", "Ticket Code", "Status"],
      ...attendees.map(a => [a.name, a.email, a.ticket, a.code, a.status])
    ];
    const csv = rows.map(row => row.map(value =>
      `"${String(value).replaceAll('"', '""')}"`
    ).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "gatherpoint-attendees.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="organiser-app">
      <aside className="organiser-sidebar">
        <div>
          <button className="organiser-brand" onClick={() => setScreen("dashboard")}>
            <span className="organiser-logo">G</span>
            <span>GatherPoint<small>Organiser Studio</small></span>
          </button>

          <nav className="organiser-nav">
            {navigation.map(([label, id]) => (
              <button
                key={id}
                className={screen === id ? "selected" : ""}
                onClick={() => { setScreen(id); setNotice(""); }}
              >
                <span>{{
                  dashboard: "▦",
                  events: "▣",
                  tickets: "▤",
                  attendees: "♧",
                  checkin: "⌗",
                  reports: "▥"
                }[id]}</span>
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="organiser-profile">
          <div className="profile-avatar">OF</div>
          <div>
            <strong>Favour Odu</strong>
            <small>EkoLive Events</small>
          </div>
        </div>
      </aside>

      <div className="organiser-workspace">
        <header className="organiser-topbar">
          <strong>{navigation.find(item => item[1] === screen)?.[0]}</strong>
          <button className="org-primary" onClick={() => { setScreen("events"); setNotice(""); }}>
            + Create Event
          </button>
        </header>

        <main className="organiser-content">
          {notice && <div className="org-notice">{notice}</div>}

          {screen === "dashboard" && (
            <>
              <div className="org-heading">
                <h1>Welcome back, Favour</h1>
                <p>Here is how your events, ticket sales and entrance check-ins are performing.</p>
              </div>

              <div className="org-stat-grid">
                <Stat title="Total Events" value={events.length + 9} detail="Across your workspace" />
                <Stat title="Tickets Sold" value="2,840" detail="+18.4% vs last month" />
                <Stat title="Estimated Revenue" value="₦42.65M" detail="Simulated ticketing total" />
                <Stat title="Check-ins" value={checkedIn + 1913} detail="67.4% average attendance" />
              </div>

              <div className="org-dashboard-grid">
                <section className="org-panel">
                  <h2>Ticket Sales Analytics</h2>
                  <p>Daily ticket registrations over the last 7 days</p>
                  <div className="org-chart">
                    {[42, 68, 54, 92, 118, 76, 62].map((value, i) => (
                      <div className="org-chart-column" key={i}>
                        <strong>{value}</strong>
                        <div style={{ height: `${value / 120 * 100}%` }} />
                        <small>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</small>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="org-panel">
                  <h2>Recent Activity</h2>
                  <Activity name="Chinedu Okafor" action="registered for Lagos Tech Summit" time="4 mins ago" />
                  <Activity name="Amina Bello" action="checked in at Gate A" time="19 mins ago" />
                  <Activity name="David Johnson" action="registered for an event" time="35 mins ago" />
                  <Activity name="EkoLive Events" action="created a new event draft" time="1 hour ago" />
                </section>
              </div>

              <section className="org-panel">
                <div className="org-panel-heading">
                  <div><h2>Your Events</h2><p>Manage your latest events</p></div>
                  <button className="org-link" onClick={() => setScreen("events")}>View all →</button>
                </div>
                <EventTable events={events.slice(0, 3)} />
              </section>
            </>
          )}

          {screen === "events" && (
            <>
              <div className="org-heading">
                <h1>Events Management</h1>
                <p>Create, organise and manage all your events in one place.</p>
              </div>

              <div className="org-panel-heading">
                <div><h2>All Events</h2><p>{events.length} events in your workspace</p></div>
                <button className="org-primary" onClick={() => setScreen("create")}>+ New Event</button>
              </div>

              <EventTable events={events} onManage={() => setScreen("tickets")} />

              <section className="org-panel org-create-shortcut">
                <h2>Create a new event</h2>
                <p>Set up your event details and publish when you're ready.</p>
                <button className="org-primary" onClick={() => setScreen("create")}>Create Event →</button>
              </section>

              <form className="org-panel org-form" onSubmit={createEvent}>
                <h2>Create Event</h2>
                <p>Add the basic details for your new event.</p>
                <label>Event name<input value={eventName} onChange={e => setEventName(e.target.value)} placeholder="e.g. Lagos Design Conference" /></label>
                <label>Venue<input value={venue} onChange={e => setVenue(e.target.value)} placeholder="Event location" /></label>
                <label>Event date<input type="date" value={eventDate} onChange={e => setEventDate(e.target.value)} /></label>
                <button className="org-primary" type="submit">Save as Draft</button>
              </form>
            </>
          )}

          {screen === "create" && (
            <>
              <div className="org-heading">
                <h1>Create a New Event</h1>
                <p>Enter the basic information for your event.</p>
              </div>
              <form className="org-panel org-form" onSubmit={createEvent}>
                <label>Event name<input value={eventName} onChange={e => setEventName(e.target.value)} placeholder="Enter event name" /></label>
                <label>Venue<input value={venue} onChange={e => setVenue(e.target.value)} placeholder="Enter venue" /></label>
                <label>Event date<input type="date" value={eventDate} onChange={e => setEventDate(e.target.value)} /></label>
                <div className="org-form-actions">
                  <button type="button" className="org-secondary" onClick={() => setScreen("events")}>Cancel</button>
                  <button type="submit" className="org-primary">Save Event</button>
                </div>
              </form>
            </>
          )}

          {screen === "tickets" && (
            <>
              <div className="org-heading">
                <h1>Event Details & Ticket Setup</h1>
                <p>Configure ticket categories, prices and available quantities.</p>
              </div>

              <section className="org-panel">
                <h2>Lagos Tech Summit 2026</h2>
                <p>December 20, 2026 · Landmark Centre, Lagos</p>
                <div className="org-stat-grid ticket-stats">
                  <Stat title="Tickets Sold" value="366" detail="Across all categories" />
                  <Stat title="Available" value="134" detail="Remaining capacity" />
                  <Stat title="Capacity" value="500" detail="Maximum attendees" />
                </div>
              </section>

              <form className="org-panel org-form" onSubmit={addTicket}>
                <h2>Add Ticket Category</h2>
                <label>Ticket name<input value={ticketName} onChange={e => setTicketName(e.target.value)} /></label>
                <label>Ticket price (₦)<input type="number" min="0" value={ticketPrice} onChange={e => setTicketPrice(e.target.value)} /></label>
                <label>Maximum quantity<input type="number" min="1" value={ticketLimit} onChange={e => setTicketLimit(e.target.value)} /></label>
                <button className="org-primary" type="submit">Save Ticket Category</button>
              </form>

              <section className="org-panel">
                <h2>Ticket Categories</h2>
                <div className="org-table-wrap">
                  <table className="org-table">
                    <thead><tr><th>Category</th><th>Price</th><th>Quantity</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>Early Bird</td><td>₦5,000</td><td>100</td><td><Status>Active</Status></td></tr>
                      <tr><td>Regular Pass</td><td>₦10,000</td><td>250</td><td><Status>Active</Status></td></tr>
                      <tr><td>VIP Pass</td><td>₦25,000</td><td>150</td><td><Status>Active</Status></td></tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {screen === "attendees" && (
            <>
              <div className="org-heading">
                <h1>Registrations & Attendees</h1>
                <p>View and manage people registered for your events.</p>
              </div>

              <div className="org-stat-grid">
                <Stat title="Total Registered" value={registered} detail="Current demo attendee list" />
                <Stat title="Checked In" value={checkedIn} detail="Verified attendees" />
                <Stat title="Cancelled" value={attendees.filter(a => a.status === "Cancelled").length} detail="Cancelled registrations" />
              </div>

              <section className="org-panel">
                <div className="org-panel-heading">
                  <div><h2>Attendee List</h2><p>Search and review registrations</p></div>
                  <button className="org-secondary" onClick={exportAttendees}>Export CSV ↓</button>
                </div>
                <input className="org-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email or ticket code..." />
                <div className="org-table-wrap">
                  <table className="org-table">
                    <thead><tr><th>Attendee</th><th>Ticket</th><th>Ticket Code</th><th>Status</th></tr></thead>
                    <tbody>
                      {attendees.filter(a => `${a.name} ${a.email} ${a.code}`.toLowerCase().includes(search.toLowerCase())).map(a => (
                        <tr key={a.code}>
                          <td><strong>{a.name}</strong><small>{a.email}</small></td>
                          <td>{a.ticket}</td>
                          <td className="org-code">{a.code}</td>
                          <td><Status status={a.status}>{a.status}</Status></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {screen === "checkin" && (
            <>
              <div className="org-heading">
                <h1>Check-in Desk</h1>
                <p>Verify attendee tickets and manage entrance access.</p>
              </div>

              <div className="org-stat-grid">
                <Stat title="Total Registered" value={registered} detail="Lagos Tech Summit" />
                <Stat title="Checked In" value={checkedIn} detail="Verified entries" />
                <Stat title="Remaining" value={registered - checkedIn} detail="Not yet checked in" />
              </div>

              <section className="org-panel org-form">
                <h2>Scan or Enter Ticket Code</h2>
                <p>Enter an attendee's ticket code to verify their registration.</p>
                <div className="org-checkin-search">
                  <input value={ticketCode} onChange={e => { setTicketCode(e.target.value); setScanState("ready"); }} placeholder="Enter ticket code..." />
                  <button className="org-primary" onClick={verifyTicket}>Verify Ticket</button>
                </div>

                {scanState === "ready" && <p className="org-hint">Enter a ticket code and select Verify Ticket.</p>}
                {scanState === "valid" && (
                  <div className="org-scan-result valid">
                    <h2>✓ Ticket Verified</h2>
                    <p>This ticket is valid and ready for check-in.</p>
                    <button className="org-primary" onClick={confirmCheckIn}>Check In Attendee</button>
                  </div>
                )}
                {scanState === "success" && (
                  <div className="org-scan-result valid">
                    <h2>✓ Check-in Successful!</h2>
                    <p>The attendee has been marked as checked in.</p>
                    <button className="org-secondary" onClick={() => { setTicketCode(""); setScanState("ready"); }}>Scan Next Ticket</button>
                  </div>
                )}
                {scanState === "already" && (
                  <div className="org-scan-result warning">
                    <h2>Already Checked In</h2>
                    <p>This ticket has already been used. Duplicate entry blocked.</p>
                  </div>
                )}
                {scanState === "invalid" && (
                  <div className="org-scan-result invalid">
                    <h2>Invalid or Cancelled Ticket</h2>
                    <p>No active registration matches that ticket code.</p>
                  </div>
                )}
              </section>
            </>
          )}

          {screen === "reports" && (
            <>
              <div className="org-heading">
                <h1>Reports & Analytics</h1>
                <p>Review ticket sales, event performance and attendee activity.</p>
              </div>

              <div className="org-stat-grid">
                <Stat title="Total Ticket Sales" value="2,840" detail="All events" />
                <Stat title="Estimated Revenue" value="₦42.65M" detail="Simulated revenue" />
                <Stat title="Attendance Rate" value="67.4%" detail="Average check-in rate" />
                <Stat title="Active Events" value={events.filter(e => e.status === "Published").length + 5} detail="Published events" />
              </div>

              <section className="org-panel">
                <h2>Weekly Ticket Sales</h2>
                <p>Ticket registrations over the last seven days</p>
                <div className="org-chart report-chart">
                  {[42, 68, 54, 92, 118, 76, 62].map((value, i) => (
                    <div className="org-chart-column" key={i}>
                      <strong>{value}</strong>
                      <div style={{ height: `${value / 120 * 100}%` }} />
                      <small>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</small>
                    </div>
                  ))}
                </div>
              </section>

              <section className="org-panel">
                <h2>Event Performance</h2>
                <EventTable events={events} />
              </section>
              <button className="org-secondary" onClick={exportAttendees}>Export Attendee Report ↓</button>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function Stat({ title, value, detail }) {
  return (
    <article className="org-stat">
      <span>{title}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function Activity({ name, action, time }) {
  return (
    <div className="org-activity">
      <span className="activity-dot" />
      <div><p><strong>{name}</strong> {action}</p><small>{time}</small></div>
    </div>
  );
}

function Status({ children, status }) {
  const style = status === "Cancelled" ? "cancelled" : status === "Checked In" ? "checked" : "";
  return <span className={`org-status ${style}`}>{children}</span>;
}

function EventTable({ events, onManage }) {
  return (
    <div className="org-table-wrap">
      <table className="org-table">
        <thead><tr><th>Event</th><th>Date</th><th>Venue</th><th>Tickets Sold</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {events.map((event, i) => (
            <tr key={`${event.name}-${i}`}>
              <td><strong>{event.name}</strong></td>
              <td>{event.date}</td>
              <td>{event.venue}</td>
              <td>{event.sold}</td>
              <td><Status>{event.status}</Status></td>
              <td>{onManage && <button className="org-link" onClick={onManage}>Manage</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
