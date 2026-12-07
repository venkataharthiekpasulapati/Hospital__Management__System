
import React, { useMemo, useState } from "react";
import {
  Activity, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, ClipboardList,
  Clock3, LayoutDashboard, LogOut, Menu, Search, Settings, ShieldCheck,
  Stethoscope, Users, UserRound, X, BedDouble, ArrowUpRight, Bell, Plus,
  HeartPulse, Building2, FileText, Pill, Headphones, MoreHorizontal
} from "lucide-react";
import "./App.css";

const appointments = [
  { id: "APT-2048", patient: "Olivia Rhye", initials: "OR", doctor: "Dr. James Carter", department: "Cardiology", date: "Today, 09:30 AM", status: "Confirmed", color: "purple" },
  { id: "APT-2047", patient: "Phoenix Baker", initials: "PB", doctor: "Dr. Sophia Lee", department: "Neurology", date: "Today, 10:15 AM", status: "Waiting", color: "orange" },
  { id: "APT-2046", patient: "Lana Steiner", initials: "LS", doctor: "Dr. Michael Chen", department: "Orthopedics", date: "Today, 11:00 AM", status: "Confirmed", color: "green" },
  { id: "APT-2045", patient: "Demi Wilkinson", initials: "DW", doctor: "Dr. Emily Davis", department: "Dermatology", date: "Today, 11:45 AM", status: "Completed", color: "pink" },
  { id: "APT-2044", patient: "Candice Wu", initials: "CW", doctor: "Dr. James Carter", department: "Cardiology", date: "Today, 12:30 PM", status: "Cancelled", color: "blue" },
];

const doctors = [
  { name: "Dr. James Carter", specialty: "Cardiologist", initials: "JC", color: "purple", availability: "Available" },
  { name: "Dr. Sophia Lee", specialty: "Neurologist", initials: "SL", color: "pink", availability: "In consultation" },
  { name: "Dr. Michael Chen", specialty: "Orthopedic", initials: "MC", color: "blue", availability: "Available" },
];

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Appointments", icon: CalendarDays },
  { label: "Patients", icon: Users },
  { label: "Doctors", icon: Stethoscope },
  { label: "Departments", icon: Building2 },
  { label: "Medical Records", icon: FileText },
  { label: "Prescriptions", icon: Pill },
];

function App() {
  const [screen, setScreen] = useState("welcome");
  const [role, setRole] = useState("Administrator");
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const filteredAppointments = useMemo(
    () =>
      appointments.filter((item) =>
        [item.patient, item.doctor, item.department, item.id]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [query]
  );

  const enterDashboard = (selectedRole = role) => {
    setRole(selectedRole);
    setScreen("dashboard");
  };

  if (screen === "welcome") {
    return <Welcome onContinue={enterDashboard} />;
  }

  return (
    <div className="app-shell">
      {mobileOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><HeartPulse size={23} /></div>
          <div>
            <strong>MediCare</strong>
            <span>Hospital Management</span>
          </div>
          <button
            className="icon-button mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="side-nav">
          {navItems.map(({ label, icon: LucideIcon }) => (
            <button
              key={label}
              className={`nav-link ${active === label ? "active" : ""}`}
              onClick={() => {
                setActive(label);
                setMobileOpen(false);
              }}
            >
              <LucideIcon size={18} />
              <span>{label}</span>
              {label === "Appointments" && (
                <span className="nav-count">8</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><Headphones size={18} /></div>
            <strong>Need help?</strong>
            <p>Our support team is here for you.</p>
            <button onClick={() => setActive("Support")}>
              Contact support <ArrowUpRight size={14} />
            </button>
          </div>

          <button className="nav-link" onClick={() => setActive("Settings")}>
            <Settings size={18} />
            <span>Settings</span>
          </button>

          <button className="nav-link logout" onClick={() => setScreen("welcome")}>
            <LogOut size={18} />
            <span>Sign out</span>
          </button>

          <div className="profile-mini">
            <div className="avatar avatar-teal">VH</div>
            <div className="profile-text">
              <strong>Venkata Harthiek</strong>
              <span>{role}</span>
            </div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              Workspace <ChevronRight size={14} /> <strong>{active}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="date-chip">
              <CalendarDays size={16} /> Sunday, December 6, 2026
            </div>

            <div className="notification-wrap">
              <button
                className="icon-button notification-button"
                aria-label="Notifications"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={19} /><i />
              </button>

              {showNotifications && (
                <div className="notification-pop">
                  <strong>Notifications</strong>
                  <p>You have 3 appointment updates today.</p>
                  <p>Bed availability report is ready.</p>
                </div>
              )}
            </div>

            <div className="top-avatar">VH</div>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">SUNDAY, DECEMBER 6, 2026</div>
              <h1>
                {active === "Overview" ? "Good morning, Harthiek" : active}
              </h1>
              <p className="subheading">
                {active === "Overview"
                  ? "Here’s what’s happening at your hospital today."
                  : `Manage and monitor ${active.toLowerCase()} across your hospital.`}
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => setActive("Appointments")}
            >
              <Plus size={17} /> New appointment
            </button>
          </div>

          {active === "Overview" ? (
            <>
              <section className="stats-grid">
                <StatCard icon={<Users size={19} />} label="Total patients" value="2,840" change="+12.8%" note="vs. last month" tone="teal" />
                <StatCard icon={<CalendarDays size={19} />} label="Appointments" value="186" change="+8.2%" note="vs. last month" tone="violet" />
                <StatCard icon={<Stethoscope size={19} />} label="Available doctors" value="24" change="+2" note="since last week" tone="blue" />
                <StatCard icon={<BedDouble size={19} />} label="Available beds" value="38" change="72%" note="occupancy rate" tone="amber" />
              </section>

              <section className="content-grid">
                <div className="panel appointments-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Recent appointments</h2>
                      <p>Keep track of today’s patient visits</p>
                    </div>
                    <button
                      className="text-button"
                      onClick={() => setActive("Appointments")}
                    >
                      View all <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div className="table-toolbar">
                    <div className="search-box">
                      <Search size={16} />
                      <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search patient, doctor..."
                      />
                    </div>
                    <button className="filter-button">
                      <span>All status</span>
                      <ChevronDown size={15} />
                    </button>
                  </div>

                  <div className="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>Patient</th>
                          <th>Doctor</th>
                          <th>Date & time</th>
                          <th>Status</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAppointments.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="patient-cell">
                                <div className={`avatar avatar-${item.color}`}>
                                  {item.initials}
                                </div>
                                <div>
                                  <strong>{item.patient}</strong>
                                  <span>{item.id}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className="doctor-cell">
                                {item.doctor}
                                <span>{item.department}</span>
                              </div>
                            </td>
                            <td className="date-cell">{item.date}</td>
                            <td>
                              <span className={`status status-${item.status.toLowerCase()}`}>
                                {item.status}
                              </span>
                            </td>
                            <td>
                              <button
                                className="dots-button"
                                aria-label={`More options for ${item.patient}`}
                              >
                                <MoreHorizontal size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}

                        {filteredAppointments.length === 0 && (
                          <tr>
                            <td colSpan="5" className="empty-state">
                              No matching appointments found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="table-footer">
                    Showing {filteredAppointments.length} of {appointments.length} appointments
                    <button onClick={() => setActive("Appointments")}>
                      See all appointments <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>

                <div className="panel doctors-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Doctor availability</h2>
                      <p>Your medical team today</p>
                    </div>
                    <button className="dots-button">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>

                  <div className="doctor-list">
                    {doctors.map((doctor) => (
                      <div className="doctor-item" key={doctor.name}>
                        <div className={`doctor-avatar avatar-${doctor.color}`}>
                          {doctor.initials}
                        </div>
                        <div className="doctor-info">
                          <strong>{doctor.name}</strong>
                          <span>{doctor.specialty}</span>
                          <small className={doctor.availability === "Available" ? "available" : "busy"}>
                            <i />{doctor.availability}
                          </small>
                        </div>
                        <button className="dots-button">
                          <MoreHorizontal size={18} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    className="outline-button"
                    onClick={() => setActive("Doctors")}
                  >
                    View all doctors
                  </button>
                </div>
              </section>

              <section className="bottom-grid">
                <div className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Patient overview</h2>
                      <p>Patient visits throughout this week</p>
                    </div>
                    <button className="filter-button">
                      This week <ChevronDown size={15} />
                    </button>
                  </div>

                  <div className="chart-legend">
                    <span><i className="legend-teal" />New patients</span>
                    <span><i className="legend-light" />Returning patients</span>
                  </div>

                  <div className="bar-chart">
                    {[
                      ["Mon", 48, 68], ["Tue", 62, 50], ["Wed", 43, 78],
                      ["Thu", 75, 58], ["Fri", 58, 88], ["Sat", 38, 64],
                      ["Sun", 52, 72]
                    ].map(([day, a, b]) => (
                      <div className="bar-group" key={day}>
                        <div className="bars">
                          <i style={{ height: `${a}%` }} />
                          <i style={{ height: `${b}%` }} />
                        </div>
                        <span>{day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="panel department-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Department overview</h2>
                      <p>Appointments by department</p>
                    </div>
                    <button className="dots-button">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>

                  <div className="department-total">
                    <strong>186</strong>
                    <span>Total appointments</span>
                  </div>

                  <div className="department-bars">
                    <DepartmentBar label="Cardiology" value="32%" width="32%" tone="teal" />
                    <DepartmentBar label="Neurology" value="24%" width="24%" tone="violet" />
                    <DepartmentBar label="Orthopedics" value="21%" width="21%" tone="blue" />
                    <DepartmentBar label="Dermatology" value="15%" width="15%" tone="amber" />
                  </div>
                </div>
              </section>
            </>
          ) : (
            <SectionPlaceholder
              active={active}
              onBack={() => setActive("Overview")}
            />
          )}

          <footer className="footer">
            <span>© 2026 MediCare Hospital Management</span>
            <span><ShieldCheck size={14} /> Secure hospital workspace</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

function Welcome({ onContinue }) {
  const [selectedRole, setSelectedRole] = useState("Administrator");

  const roles = [
    { name: "Administrator", desc: "Manage hospital operations", icon: ShieldCheck },
    { name: "Doctor", desc: "Access patients and appointments", icon: Stethoscope },
    { name: "Receptionist", desc: "Manage front-desk activities", icon: ClipboardList }
  ];

  return (
    <div className="welcome-screen">
      <div className="welcome-nav">
        <div className="brand">
          <div className="brand-mark"><HeartPulse size={23} /></div>
          <div>
            <strong>MediCare</strong>
            <span>Hospital Management</span>
          </div>
        </div>
        <span className="secure-label">
          <ShieldCheck size={15} /> Secure portal
        </span>
      </div>

      <div className="welcome-content">
        <div className="welcome-copy">
          <div className="eyebrow">SMARTER HEALTHCARE MANAGEMENT</div>
          <h1>Better care starts with <span>better coordination.</span></h1>
          <p>
            A unified workspace to help your healthcare team manage patients,
            appointments, doctors, and daily hospital operations.
          </p>

          <div className="welcome-features">
            <div>
              <span><Activity size={18} /></span>
              <div>
                <strong>Everything in one place</strong>
                <small>Manage daily operations with clarity</small>
              </div>
            </div>
            <div>
              <span><ShieldCheck size={18} /></span>
              <div>
                <strong>Designed for care teams</strong>
                <small>A secure, organized workspace</small>
              </div>
            </div>
          </div>
        </div>

        <div className="role-card">
          <div className="role-card-icon"><HeartPulse size={22} /></div>
          <h2>Welcome to MediCare</h2>
          <p>Select your role to access your workspace.</p>

          <div className="role-options">
            {roles.map(({ name, desc, icon: LucideIcon }) => (
              <button
                key={name}
                className={`role-option ${selectedRole === name ? "selected" : ""}`}
                onClick={() => setSelectedRole(name)}
              >
                <span className="role-icon">
                  <LucideIcon size={19} />
                </span>
                <span className="role-copy">
                  <strong>{name}</strong>
                  <small>{desc}</small>
                </span>
                <span className="radio-dot">
                  {selectedRole === name && <i />}
                </span>
              </button>
            ))}
          </div>

          <button
            className="primary-button continue-button"
            onClick={() => onContinue(selectedRole)}
          >
            Continue to dashboard <ArrowUpRight size={17} />
          </button>

          <small className="demo-note">
            Demo interface · Authentication will be connected in a later phase
          </small>
        </div>
      </div>

      <div className="welcome-footer">
        <span>© 2026 MediCare</span>
        <span>Healthcare, thoughtfully organized.</span>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, change, note, tone }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className={`stat-icon tone-${tone}`}>{icon}</span>
        <span className="stat-change">{change} <ArrowUpRight size={13} /></span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}

function DepartmentBar({ label, value, width, tone }) {
  return (
    <div className="department-row">
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="progress-track">
        <i className={`progress-${tone}`} style={{ width }} />
      </div>
    </div>
  );
}

function SectionPlaceholder({ active, onBack }) {
  const details = {
    Appointments: ["Appointment calendar", "Review bookings, manage visit schedules, and track appointment status."],
    Patients: ["Patient directory", "Maintain patient profiles and access their visit history."],
    Doctors: ["Medical team", "View doctor profiles, specialties, and availability."],
    Departments: ["Hospital departments", "Organize departments and their assigned medical teams."],
    "Medical Records": ["Medical records", "Access and organize patient clinical documentation."],
    Prescriptions: ["Prescription management", "Review prescriptions and medication details."],
    Support: ["Support center", "Get help with your hospital workspace."],
    Settings: ["Workspace settings", "Manage preferences and hospital configuration."]
  };

  const [title, description] = details[active] || [
    "Workspace",
    "This section is being prepared."
  ];

  return (
    <div className="panel placeholder-panel">
      <div className="placeholder-icon"><ClipboardList size={26} /></div>
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="coming-soon">
        Module UI coming in the next development phase
      </span>
      <button className="outline-button" onClick={onBack}>
        <ChevronLeft size={16} /> Back to overview
      </button>
    </div>
  );
}

export default App;
