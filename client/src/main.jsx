
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function Dashboard() {
  const [showModal, setShowModal] = useState(false);

  const employees = [
    { id: 1, name: "Rahul Sharma", role: "Developer", status: "Active" },
    { id: 2, name: "Priya Verma", role: "Designer", status: "Active" },
    { id: 3, name: "Amit Patel", role: "Manager", status: "Pending" }
  ];

  return (
    <>
      <header className="header">
        <h1>Enterprise Dashboard</h1>
        <nav aria-label="Main navigation">
          <a href="#dashboard">Dashboard</a>
          <a href="#employees">Employees</a>
          <a href="#settings">Settings</a>
        </nav>
      </header>

      <div className="layout">
        <aside className="sidebar" aria-label="Sidebar">
          <h2>Menu</h2>
          <a href="#dashboard">Overview</a>
          <a href="#employees">Team Members</a>
          <a href="#reports">Reports</a>
        </aside>

        <main id="dashboard">
          <section aria-labelledby="overview-title">
            <h2 id="overview-title">Dashboard Overview</h2>
            <div className="cards">
              <article className="card">
                <h3>Total Employees</h3>
                <p>120</p>
              </article>
              <article className="card">
                <h3>Active Projects</h3>
                <p>18</p>
              </article>
              <article className="card">
                <h3>Pending Tasks</h3>
                <p>25</p>
              </article>
            </div>
          </section>

          <section id="employees" aria-labelledby="employee-title">
            <h2 id="employee-title">Employee Details</h2>
            <button onClick={() => setShowModal(true)}>
              Add Employee
            </button>

            <div className="table-container">
              <table>
                <caption>Employee information and current status</caption>
                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Name</th>
                    <th scope="col">Role</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.id}</td>
                      <td>{employee.name}</td>
                      <td>{employee.role}</td>
                      <td>{employee.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="settings" aria-labelledby="settings-title">
            <h2 id="settings-title">Employee Registration</h2>
            <form>
              <fieldset>
                <legend>Personal Information</legend>

                <label htmlFor="name">Full Name</label>
                <input id="name" name="name" type="text" required
                  autoComplete="name" />

                <label htmlFor="email">Email Address</label>
                <input id="email" name="email" type="email" required
                  autoComplete="email" />

                <label htmlFor="role">Select Role</label>
                <select id="role" name="role" required defaultValue="">
                  <option value="" disabled>Select a role</option>
                  <option value="developer">Developer</option>
                  <option value="designer">Designer</option>
                  <option value="manager">Manager</option>
                </select>

                <button type="submit">Submit</button>
              </fieldset>
            </form>
          </section>
        </main>
      </div>

      <footer>
        <p>© 2026 Enterprise Dashboard. All rights reserved.</p>
      </footer>

      {showModal && (
        <div className="modal-backdrop">
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <h2 id="modal-title">Add New Employee</h2>
            <p>Employee registration form.</p>
            <button onClick={() => setShowModal(false)}>
              Close
            </button>
          </section>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<Dashboard />);
