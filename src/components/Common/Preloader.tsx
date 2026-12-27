import styles from "./Preloader.module.css";

// Runs before the first paint, so only the first page of a visit plays the whole animation.
const markVisit = `try{if(sessionStorage.getItem("haven-visited"))document.documentElement.dataset.visited="";sessionStorage.setItem("haven-visited","1")}catch{}`;

const house = "M8 120L128 16L178 59.33V32H208V85.33L248 120H218V222H180V145A52 52 0 0 0 76 145V222H38V120Z";

/** The logo is drawn, its front door opens, and the visitor walks in. CSS only, so it always finishes. */
export default function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: markVisit }} />
      <div aria-hidden="true" className={styles.loader}>
        <svg viewBox="0 0 256 256" className={styles.house}>
          <clipPath id="haven-doorway">
            <path d="M92 145A36 36 0 0 1 164 145V240H92Z" />
          </clipPath>
          <path className={styles.outline} d={house} pathLength={1} />
          <path className={styles.walls} d={house} />
          <path className={styles.light} d="M92 145A36 36 0 0 1 164 145V222H92Z" />
          <g className={styles.doorway} clipPath="url(#haven-doorway)">
            <rect className={styles.door} x="92" y="60" width="72" height="162" />
            <circle className={styles.knob} cx="126" cy="175" r="8" />
          </g>
        </svg>
        {/* The name only, cut from the logo file. */}
        <svg viewBox="290 50 1123 156" className={styles.name}>
          <image href="/logo.svg" width="1413" height="256" />
        </svg>
      </div>
    </>
  );
}
