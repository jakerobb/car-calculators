// The development page. It isn't part of the build.
import "./dev.css";
import {mount} from "./remote";

await mount(document.getElementById("app")!, location.search.slice(1) || "speed-and-gearing");
