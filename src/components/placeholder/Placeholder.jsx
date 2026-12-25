import { Button } from "../button/Button.jsx";
import { SiteLayout } from "../layout/SiteLayout.jsx";

/** Holds a page's address until its approved design is built. */
export function Placeholder({ title }) {
  return (
    <SiteLayout current="work">
      <div className="wrap">
        <h1>{title}</h1>
        <Button href="/">Go to the home page</Button>
      </div>
    </SiteLayout>
  );
}
