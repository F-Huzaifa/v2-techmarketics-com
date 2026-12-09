import home from "@/assets/architectural-home.jpg.asset.json";
import sneaker from "@/assets/sneaker-product.jpg.asset.json";
import fashion from "@/assets/urban-fashion.jpg.asset.json";

function BrowserTop() {
  return (
    <div className="browser-top">
      <i />
      <i />
      <i />
    </div>
  );
}

export function ProjectPreview({ id }: { id: string }) {
  if (id === "propvista")
    return (
      <div
        className="project-preview preview-property"
        aria-label="PropVista property website concept"
      >
        <div className="browser-mockup">
          <BrowserTop />
          <div className="mockup-nav">
            <strong>
              propvista<span> ↗</span>
            </strong>
            <span>BUY &nbsp; RENT &nbsp; ABOUT US &nbsp; CONTACT</span>
          </div>
          <div className="property-cover">
            <img
              src={home.url}
              alt="Contemporary white architectural home with a landscaped courtyard"
              loading="lazy"
            />
            <h4>
              Find a place.
              <br />
              Make it yours.
            </h4>
          </div>
          <div className="property-search">
            <span>Location &nbsp;⌄</span>
            <span>Property type &nbsp;⌄</span>
            <span>Your budget &nbsp;⌄</span>
            <b>Find your home ↗</b>
          </div>
        </div>
      </div>
    );
  if (id === "scalecart")
    return (
      <div
        className="project-preview preview-commerce"
        aria-label="ScaleCart growth campaign concept"
      >
        <img
          className="product-shoe"
          src={sneaker.url}
          alt="Red performance sneaker product campaign"
          loading="lazy"
        />
        <div className="growth-dashboard">
          <small>SCALECART / GROWTH OVERVIEW</small>
          <h4>Built for the next step.</h4>
          <div className="dashboard-total">↗ Growth</div>
          <div className="dashboard-caption">Acquisition · Conversion · Retention</div>
          <div className="chart-bars">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <small>ILLUSTRATIVE CAMPAIGN DASHBOARD</small>
        </div>
      </div>
    );
  if (id === "apex")
    return (
      <div
        className="project-preview preview-apex"
        aria-label="Apex architecture studio identity concept"
      >
        <div className="apex-logo">
          <span className="apex-symbol">Λ</span>
          <strong>apex.</strong>
          <small>ARCHITECTURE & DESIGN</small>
        </div>
        <div className="apex-stationery">
          <strong>apex.</strong>
          <span>
            FORM FOLLOWS
            <br />
            POSSIBILITY.
            <br />
            <br />
            Architecture & Design
            <br />
            Brand identity system
            <br />
            Bengaluru, India
          </span>
        </div>
      </div>
    );
  if (id === "urbanvibe")
    return (
      <div
        className="project-preview preview-reels"
        aria-label="UrbanVibe short-form fashion video concept"
      >
        <div className="reel-frame">
          <img src={fashion.url} alt="Street style fashion editorial" loading="lazy" />
          <strong>
            NOT JUST
            <br />A LOOK.
            <br />A VIBE.
          </strong>
        </div>
        <div className="reel-frame">
          <img src={fashion.url} alt="UrbanVibe fashion creative variation" loading="lazy" />
          <strong>
            YOUR CITY.
            <br />
            YOUR
            <br />
            RULES.
          </strong>
        </div>
      </div>
    );
  if (id === "finedge")
    return (
      <div
        className="project-preview preview-finance"
        aria-label="FinEdge corporate website concept"
      >
        <div className="browser-mockup">
          <BrowserTop />
          <div className="mockup-nav">
            <strong>FinEdge.</strong>
            <span>EXPERTISE &nbsp; INSIGHTS &nbsp; LET’S TALK ↗</span>
          </div>
          <div className="finance-content">
            <small>CLARITY IN A COMPLEX WORLD</small>
            <h4>
              A sharper perspective.
              <br />A stronger tomorrow.
            </h4>
            <p>
              Independent thinking. Considered advice. Financial expertise built around your
              ambitions.
            </p>
            <div className="finance-bottom">
              <span>01 / Advisory</span>
              <span>02 / Strategy</span>
              <span>03 / Growth ↗</span>
            </div>
          </div>
        </div>
      </div>
    );
  return (
    <div className="project-preview preview-aura" aria-label="Aura consumer brand launch concept">
      <div className="aura-box">
        <h4>aura.</h4>
        <small>
          EVERYDAY, ELEVATED.
          <br />A LITTLE GOOD GOES A LONG WAY.
        </small>
      </div>
      <div className="aura-copy">
        <h4>
          Feel good.
          <br />
          Look good.
          <br />
          Do good.
        </h4>
        <span>MEET YOUR NEW EVERYDAY ↗</span>
      </div>
    </div>
  );
}
