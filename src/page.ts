// Entry for the inner pages (projects, samples, learning, garden): shared styles and the star field.
// No analytics or tracking.
import "./styles/main.css";
import "./styles/components.css";
import "./styles/pages.css";
import { initStars } from "./features/stars";
import { initMenu } from "./features/menu";

document.documentElement.classList.replace("no-js", "js");
initStars();
initMenu();
