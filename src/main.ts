// Rory's portfolio. No analytics or tracking; the only third party is Google Fonts.
import "./styles/main.css";
import "./styles/components.css";
import { initStars } from "./features/stars";
import { initMenu } from "./features/menu";
import { initNavSpy, initReveal } from "./features/reveal";
import { initChannels, initHighlight, initMotionToggle, initSparkleTrail } from "./features/interactions";
import { initRawr } from "./features/rawr";
import { isPaused } from "./lib/motion";

document.documentElement.classList.replace("no-js", "js");

initMotionToggle();
initStars();
initMenu();
initReveal();
initNavSpy();
initChannels();
initHighlight();
initRawr();
initSparkleTrail();

/* the 3D scene: only with WebGL2, loaded once the page is usable, in its own chunk */
const stage = document.getElementById("stage");
const hasWebGL2 = (() => {
  try {
    const ctx = document.createElement("canvas").getContext("webgl2");
    ctx?.getExtension("WEBGL_lose_context")?.loseContext(); // free the test context
    return !!ctx;
  } catch {
    return false;
  }
})();

if (stage && hasWebGL2) {
  const start = (): void => {
    import("./scene/pearlCross")
      .then((m) => m.mountPearlCross(stage, { paused: isPaused() }))
      .catch(() => {
        /* the drawn fallback cross stays in place */
      });
  };
  if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 800 });
  else setTimeout(start, 200);
}
