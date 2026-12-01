import type { Metadata } from "next";
import { TeamDirectory } from "./team-directory";

export const metadata: Metadata = { title: "Meet the Team · E-CELL IIIT Pune" };

export default function TeamPage(): React.JSX.Element {
  return (
    <main id="main-content" className="site-shell py-12 md:py-20">
      <TeamDirectory />
    </main>
  );
}
