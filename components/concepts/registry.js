// Maps each design concept to its screens.
import { ALive, BLive, CLive } from "./live";
import ALanding from "./a/Landing";
import AAuth from "./a/Auth";
import ADashboard from "./a/Dashboard";
import ASetup from "./a/Setup";
import AFeedback from "./a/Feedback";
import BLanding from "./b/Landing";
import BAuth from "./b/Auth";
import BDashboard from "./b/Dashboard";
import BSetup from "./b/Setup";
import BFeedback from "./b/Feedback";
import CLanding from "./c/Landing";
import CAuth from "./c/Auth";
import CDashboard from "./c/Dashboard";
import CSetup from "./c/Setup";
import CFeedback from "./c/Feedback";

export const CONCEPTS = {
  a: { Landing: ALanding, Auth: AAuth, Dashboard: ADashboard, Setup: ASetup, Live: ALive, Feedback: AFeedback },
  b: { Landing: BLanding, Auth: BAuth, Dashboard: BDashboard, Setup: BSetup, Live: BLive, Feedback: BFeedback },
  c: { Landing: CLanding, Auth: CAuth, Dashboard: CDashboard, Setup: CSetup, Live: CLive, Feedback: CFeedback },
};

// The theme the main site (/, /sign-in, /dashboard, ...) uses. The others stay
// available at /concepts/<id>; the old site lives unrouted in app/_classic.
export const MAIN_CONCEPT = "b"; // "The Debrief"
