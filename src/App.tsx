import { GoalsForGlioLogo } from "./components/GoalsForGlioLogo";
import "./App.css";

const CURRENT_YEAR = new Date().getFullYear();
const MORE_INFO_URL =
  "https://nbtsevents.braintumor.org/event/2025-goals-for-glio/e674090";

const EXTERNAL_LINK_ICON = (
  <svg
    width={16}
    height={16}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6.5 3.5H3.5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-3" />
    <path d="M9.5 2.5h4v4" />
    <path d="M13.5 2.5 7 9" />
  </svg>
);

function App() {
  return (
    <div className="page">
      <div className="top-bar" aria-hidden="true" />

      <main className="main">
        <div className="card">
          <div className="logo-wrap">
            <GoalsForGlioLogo className="brand-logo" />
          </div>

          <hr className="divider" />

          <h1 className="headline">Our new website is on the way.</h1>

          <p className="description">
            Goals for Glio is building a new online home to support glioblastoma
            awareness, education, and those impacted by brain cancer. Thank you
            for your patience, and please check back soon.
          </p>

          <div className="cta-wrap">
            <a
              className="cta-button"
              href={MORE_INFO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Get More Information</span>
              {EXTERNAL_LINK_ICON}
            </a>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; {CURRENT_YEAR} Goals for Glio</p>
      </footer>
    </div>
  );
}

export default App;
