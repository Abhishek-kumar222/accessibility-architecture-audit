import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function App() {
  return (
    <main className="container">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <p className="eyebrow">Accessible project foundation</p>
        <h1>Public Service Portal</h1>
        <p>A starter interface built with semantic HTML and keyboard access in mind.</p>
      </header>
      <nav aria-label="Main navigation">
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <section id="main-content" tabIndex="-1">
        <h2 id="services">Services</h2>
        <p>This placeholder demonstrates a clean, accessible frontend entry point.</p>
        <button type="button" onClick={() => window.alert('Demo action')}>Explore services</button>
      </section>
      <section id="about">
        <h2>About this starter</h2>
        <p>Use landmarks, visible focus states, descriptive labels and sufficient contrast.</p>
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <form>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <button type="submit">Submit</button>
        </form>
      </section>
      <footer><p>Accessibility audit starter — replace this demo content for your project.</p></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
