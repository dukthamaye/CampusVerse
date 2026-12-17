
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useParams
} from "react-router-dom";

import { useState } from "react";
import "./App.css";

// ALL 40 EVENTS
const events = [
  // CSE - Technical
  { title: "Code Sprint", department: "CSE", category: "Technical", poster: "/posters/CSE/Code-Sprint.jpg" },
  { title: "Bug Hunt", department: "CSE", category: "Technical", poster: "/posters/CSE/Bug-Hunt.jpg" },
  { title: "Hackathon", department: "CSE", category: "Technical", poster: "/posters/CSE/Hackathon.jpg" },
  { title: "Web Wizards", department: "CSE", category: "Technical", poster: "/posters/CSE/Web-Wizards.jpg" },
  { title: "AI Quest", department: "CSE", category: "Technical", poster: "/posters/CSE/AI-Quest.jpg" },

  // CSE - Non-Technical
  { title: "Treasure Hunt", department: "CSE", category: "Non-Technical", poster: "/posters/CSE/Treasure-Hunt.jpg" },
  { title: "Meme Wars", department: "CSE", category: "Non-Technical", poster: "/posters/CSE/Meme-Wars.jpg" },
  { title: "Murder Mystery", department: "CSE", category: "Non-Technical", poster: "/posters/CSE/Murder-Mystery.jpg" },
  { title: "E-Sports Arena", department: "CSE", category: "Non-Technical", poster: "/posters/CSE/E-Sports-Arena.jpg" },
  { title: "Shutter Stories", department: "CSE", category: "Non-Technical", poster: "/posters/CSE/Shutter-Stories.jpg" },

  // IT - Technical
  { title: "Cyber CTF", department: "IT", category: "Technical", poster: "/posters/IT/Cyber-CTF.jpg" },
  { title: "App Athon", department: "IT", category: "Technical", poster: "/posters/IT/App-Athon.jpg" },
  { title: "SQL Showdown", department: "IT", category: "Technical", poster: "/posters/IT/SQL-Showdown.jpg" },
  { title: "UI/UX Clash", department: "IT", category: "Technical", poster: "/posters/IT/UI-UX-Clash.jpg" },
  { title: "Cloud Quest", department: "IT", category: "Technical", poster: "/posters/IT/Cloud-Quest.jpg" },

  // IT - Non-Technical
  { title: "Escape Room", department: "IT", category: "Non-Technical", poster: "/posters/IT/Escape-Room.jpg" },
  { title: "Reel Making", department: "IT", category: "Non-Technical", poster: "/posters/IT/Reel-Making.jpg" },
  { title: "Tech-Free Tambola", department: "IT", category: "Non-Technical", poster: "/posters/IT/Tech-Free-Tambola.jpg" },
  { title: "Dumb Charades", department: "IT", category: "Non-Technical", poster: "/posters/IT/Dumb-Charades.jpg" },
  { title: "Stand-Up Open Mic", department: "IT", category: "Non-Technical", poster: "/posters/IT/Stand-Up-Open-Mic.jpg" },

  // EEE - Technical
  { title: "Circuit Debugging", department: "EEE", category: "Technical", poster: "/posters/EEE/Circuit-Debugging.jpg" },
  { title: "Power Quiz", department: "EEE", category: "Technical", poster: "/posters/EEE/Power-Quiz.jpg" },
  { title: "Robo Race", department: "EEE", category: "Technical", poster: "/posters/EEE/Robo-Race.jpg" },
  { title: "Paper Presentation", department: "EEE", category: "Technical", poster: "/posters/EEE/Paper-Presentation.jpg" },
  { title: "Project Expo", department: "EEE", category: "Technical", poster: "/posters/EEE/Project-Expo.jpg" },

  // EEE - Non-Technical
  { title: "Balloon Cricket", department: "EEE", category: "Non-Technical", poster: "/posters/EEE/Balloon-Cricket.jpg" },
  { title: "Antakshari", department: "EEE", category: "Non-Technical", poster: "/posters/EEE/Antakshari.jpg" },
  { title: "Minute to Win It", department: "EEE", category: "Non-Technical", poster: "/posters/EEE/Minute-to-Win-It.jpg" },
  { title: "Face Painting", department: "EEE", category: "Non-Technical", poster: "/posters/EEE/Face-Painting.jpg" },
  { title: "Tug of War", department: "EEE", category: "Non-Technical", poster: "/posters/EEE/Tug-of-War.jpg" },

  // MECH - Technical
  { title: "CAD Master", department: "MECH", category: "Technical", poster: "/posters/MECH/CAD-Master.jpg" },
  { title: "Bridge Building", department: "MECH", category: "Technical", poster: "/posters/MECH/Bridge-Building.jpg" },
  { title: "Auto Quiz", department: "MECH", category: "Technical", poster: "/posters/MECH/Auto-Quiz.jpg" },
  { title: "Junkyard Wars", department: "MECH", category: "Technical", poster: "/posters/MECH/Junkyard-Wars.jpg" },
  { title: "Lathe Legends", department: "MECH", category: "Technical", poster: "/posters/MECH/Lathe-Legends.jpg" },

  // MECH - Non-Technical
  { title: "Box Cricket", department: "MECH", category: "Non-Technical", poster: "/posters/MECH/Box-Cricket.jpg" },
  { title: "Arm Wrestling", department: "MECH", category: "Non-Technical", poster: "/posters/MECH/Arm-Wrestling.jpg" },
  { title: "Ludo League", department: "MECH", category: "Non-Technical", poster: "/posters/MECH/Ludo-League.jpg" },
  { title: "Food Without Fire", department: "MECH", category: "Non-Technical", poster: "/posters/MECH/Food-Without-Fire.jpg" },
  { title: "Carrom Cup", department: "MECH", category: "Non-Technical", poster: "/posters/MECH/Carrom-Cup.jpg" }
];


// HOME PAGE
function Home() {
  const upcomingEvents = [
    {
      title: "Code Clash",
      department: "CSE",
      category: "Technical",
      date: "20 Jan 2027",
      fee: "₹100",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
    },
    {
      title: "Circuitrix",
      department: "EEE",
      category: "Technical",
      date: "22 Jan 2027",
      fee: "₹150",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600"
    },
    {
      title: "Robo Wars",
      department: "MECH",
      category: "Competition",
      date: "25 Jan 2027",
      fee: "₹100",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600"
    }
  ];

  return (
    <>
      <main className="hero">
        <p className="eyebrow">WELCOME TO YOUR CAMPUS WORLD</p>

        <h1>
          A World of <span>Campus Activities.</span>
        </h1>

        <p className="hero-description">
          Discover exciting events, connect with students,
          participate in competitions and make your college
          experience unforgettable.
        </p>

        <div className="hero-buttons">
          <NavLink to="/events" className="primary-btn">
            Explore Events →
          </NavLink>

          <NavLink to="/tshirts" className="secondary-btn">
            Explore T-Shirts
          </NavLink>
        </div>
      </main>

      <section className="events-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHAT'S HAPPENING</p>
            <h2>Upcoming Events</h2>
            <p>Explore exciting events happening across departments.</p>
          </div>

          <NavLink to="/events" className="view-all">
            View all →
          </NavLink>
        </div>

        <div className="event-grid">
          {upcomingEvents.map((event, index) => (
            <div className="event-card" key={index}>
              <img src={event.image} alt={event.title} />

              <div className="event-content">
                <span className="department-tag">
                  {event.department}
                </span>

                <p className="event-category">{event.category}</p>

                <h3>{event.title}</h3>

                <p className="event-date">📅 {event.date}</p>

                <div className="event-bottom">
                  <span>{event.fee}</span>

                  <NavLink to="/events">
                    View Details →
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}


// EVENTS PAGE
function Events() {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents = events.filter(event => {
    const departmentMatch =
      selectedDepartment === "All" ||
      event.department === selectedDepartment;

    const categoryMatch =
      selectedCategory === "All" ||
      event.category === selectedCategory;

    return departmentMatch && categoryMatch;
  });

  return (
    <main className="events-page">
      <div className="events-header">
        <p className="eyebrow">DISCOVER & PARTICIPATE</p>
        <h1>Explore Campus Events</h1>
        <p>Find exciting events happening across all departments.</p>
      </div>

      <div className="filter-section">
        <h3>Department</h3>

        <div className="department-filters">
          {["All", "CSE", "IT", "EEE", "MECH"].map(dept => (
            <button
              key={dept}
              className={
                selectedDepartment === dept
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setSelectedDepartment(dept)}
            >
              {dept === "All" ? "All Departments" : dept}
            </button>
          ))}
        </div>

        <h3>Event Category</h3>

        <div className="department-filters">
          {["All", "Technical", "Non-Technical"].map(category => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category === "All" ? "All Categories" : category}
            </button>
          ))}
        </div>
      </div>

      <p className="event-count">
        Showing {filteredEvents.length} of {events.length} events
      </p>

      <div className="events-page-grid">
        {filteredEvents.map(event => (
          <NavLink
            to={`/event/${encodeURIComponent(event.title)}`}
            className="event-card event-link"
            key={event.title}
          >
            <img src={event.poster} alt={event.title} />

            <div className="event-content">
              <span className="department-tag">
                {event.department}
              </span>

              <p className="event-category">{event.category}</p>

              <h3>{event.title}</h3>

              <div className="event-bottom">
                <span>View Details</span>
                <span>→</span>
              </div>
            </div>
          </NavLink>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <p>No events found for these filters.</p>
      )}
    </main>
  );
}


// EVENT DETAILS PAGE
function EventDetails() {
  const { title } = useParams();

  const event = events.find(
    item => item.title.toLowerCase() === decodeURIComponent(title).toLowerCase()
  );

  if (!event) {
    return (
      <main className="page">
        <h1>Event not found</h1>
        <NavLink to="/events">← Back to Events</NavLink>
      </main>
    );
  }

  return (
    <main className="event-details-page">
      <NavLink to="/events" className="back-link">
        ← Back to Events
      </NavLink>

      <div className="event-details-container">
        <div className="event-details-poster">
          <img src={event.poster} alt={event.title} />
        </div>

        <div className="event-details-info">
          <span className="department-tag">
            {event.department}
          </span>

          <p className="event-category">{event.category}</p>

          <h1>{event.title}</h1>

          <p className="details-description">
            Explore this exciting {event.category.toLowerCase()} event
            organized by the {event.department} department.
            Get ready to participate and showcase your skills!
          </p>

          <div className="details-info-box">
            <p>
              <strong>Department:</strong> {event.department}
            </p>

            <p>
              <strong>Category:</strong> {event.category}
            </p>

            <p>
              <strong>Event:</strong> {event.title}
            </p>
          </div>

          <p className="details-note">
            Event schedule, registration fee and coordinator
            information will be displayed here.
          </p>

          <button className="details-register-btn" disabled>
            Registration Coming Soon
          </button>
        </div>
      </div>
    </main>
  );
}


// T-SHIRTS PAGE
function TShirts() {
  const [selectedDepartment, setSelectedDepartment] = useState("All");

  const tshirts = [
    {
      department: "CSE",
      image: "/tshirts/CSE/CSE.jpg"
    },
    {
      department: "IT",
      image: "/tshirts/IT/IT.jpg"
    },
    {
      department: "EEE",
      image: "/tshirts/EEE/EEE.jpg"
    },
    {
      department: "MECH",
      image: "/tshirts/MECH/MECH.jpg"
    }
  ];

  const filteredTShirts = tshirts.filter(tshirt =>
    selectedDepartment === "All" ||
    tshirt.department === selectedDepartment
  );

  return (
    <main className="events-page">
      <div className="events-header">
        <p className="eyebrow">CAMPUS COLLECTION</p>
        <h1>Campus T-Shirts</h1>
        <p>Explore T-shirt designs from all departments.</p>
      </div>

      <div className="filter-section">
        <h3>Department</h3>

        <div className="department-filters">
          {["All", "CSE", "IT", "EEE", "MECH"].map(dept => (
            <button
              key={dept}
              className={
                selectedDepartment === dept
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setSelectedDepartment(dept)}
            >
              {dept === "All" ? "All Departments" : dept}
            </button>
          ))}
        </div>
      </div>

      <p className="event-count">
        Showing {filteredTShirts.length} of {tshirts.length} designs
      </p>

      <div className="events-page-grid">
        {filteredTShirts.map(tshirt => (
          <div className="event-card" key={tshirt.department}>
            <img
              src={tshirt.image}
              alt={`${tshirt.department} department T-shirt`}
            />

            <div className="event-content">
              <span className="department-tag">
                {tshirt.department}
              </span>

              <h3>{tshirt.department} Department T-Shirt</h3>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}


// MY REGISTRATIONS PAGE
function MyRegistrations() {
  return (
    <main className="page">
      <h1>My Registrations</h1>
      <p>View your event registrations.</p>
    </main>
  );
}


// PROFILE PAGE
function Profile() {
  return (
    <main className="page">
      <h1>My Profile</h1>
      <p>Manage your account.</p>
    </main>
  );
}


// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <nav className="navbar">
          <NavLink to="/" className="logo">
            Campus<span>Verse.</span>
          </NavLink>

          <div className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/events">Events</NavLink>
            <NavLink to="/tshirts">T-Shirts</NavLink>
            <NavLink to="/registrations">My Registrations</NavLink>
            <NavLink to="/profile">Profile</NavLink>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/event/:title" element={<EventDetails />} />
          <Route path="/tshirts" element={<TShirts />} />
          <Route path="/registrations" element={<MyRegistrations />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
