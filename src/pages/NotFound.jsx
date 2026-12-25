import { Button } from "../components/button/Button.jsx";
import { Layer, LayerLabel, LayerStack } from "../components/layers/Layers.jsx";
import { SiteLayout } from "../components/layout/SiteLayout.jsx";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <SiteLayout>
      <section className={`wrap ${styles.page}`}>
        <h1>There is no page on this layer</h1>
        <p className={styles.text}>The address may have changed. The work is still where it was.</p>
        <Button href="/">Go to the home page</Button>

        <div className={styles.drawing}>
          <LayerStack className={styles.stack}>
            <Layer level={4} tone="ai" />
            <Layer level={3} tone="data" />
            <Layer level={2} missing />
            <Layer level={1} tone="api" />
          </LayerStack>
          <LayerLabel className={styles.label} title="404" note="This one is missing." />
        </div>
      </section>
    </SiteLayout>
  );
}
