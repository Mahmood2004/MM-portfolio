import {
  FacilityDrawing,
  LocalPointDrawing,
  ProducerDrawing,
  VendorDrawing,
} from "./HarvestDrawings.jsx";
import styles from "./HarvestPath.module.css";

const places = [
  {
    name: "Producer",
    text: "The harvest is recorded, then handed over to a facility.",
    device: "On a phone",
    Drawing: ProducerDrawing,
  },
  {
    name: "Processing facility",
    text: "What arrives is confirmed and labelled. Each processing step is logged until the goods are ready.",
    device: "On the web",
    Drawing: FacilityDrawing,
  },
  {
    name: "Local point",
    text: "Finished goods are kept in stock, and vendors’ orders are prepared.",
    device: "On the web",
    Drawing: LocalPointDrawing,
  },
  {
    name: "Vendor",
    text: "Goods are ordered, then collected at the local point or delivered.",
    device: "On a phone",
    Drawing: VendorDrawing,
  },
];

/** The approved public picture of what Atizan Ledger does. */
export function HarvestPath() {
  return (
    <section className={`wrap ${styles.path}`}>
      <div className={styles.heading}>
        <h2>From harvest to stall</h2>
        <p>The platform follows goods along this path, one step at a time.</p>
      </div>

      <div className={styles.cutaway}>
        <ol>
          {places.map(({ name, text, device, Drawing }) => (
            <li key={name}>
              <div className={styles.drawing}>
                <Drawing />
              </div>
              <div className={styles.ground} />
              <div className={styles.place}>
                <h3>{name}</h3>
                <p>{text}</p>
                <span>{device}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.shared} data-tone="api">
          <strong>One set of services</strong>{" "}
          <span>checks who is asking and passes each step on to the next place.</span>
        </p>
        <p className={styles.shared} data-tone="data">
          <strong>One shared record</strong>{" "}
          <span>keeps where a batch came from and what was done to it.</span>
        </p>
      </div>
    </section>
  );
}
