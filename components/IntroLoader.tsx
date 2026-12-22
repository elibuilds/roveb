const words = ["Design", "Drafting", "Visualization"];

/**
 * Runs before the page paints: if the intro already played in this tab, mark the
 * page so the CSS hides it. Without JavaScript it plays on every load, which is fine.
 */
export const introScript = `try{var s=sessionStorage;if(s.getItem("roveb-intro"))document.documentElement.dataset.intro="seen";else s.setItem("roveb-intro","1")}catch(e){}`;

/**
 * The opening screen. It is plain CSS (see "Intro" in globals.css), so it starts
 * with the first paint instead of waiting for React, and it never waits on the
 * network. It stops blocking clicks when it finishes, and is skipped for visitors
 * who ask for reduced motion.
 */
export default function IntroLoader() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-words text-[clamp(2.75rem,11vw,9rem)] font-medium leading-none tracking-tight">
        {words.map((word, index) => (
          <span key={word} className="intro-word" style={{ "--i": index } as React.CSSProperties}>
            <span>{word}</span>
          </span>
        ))}
      </div>
      <div className="intro-meta">
        <span>ROVEB</span>
        <span>Building &amp; interior design</span>
      </div>
      <span className="intro-bar" />
    </div>
  );
}
