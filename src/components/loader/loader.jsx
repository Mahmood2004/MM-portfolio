import { useEffect, useState } from "react";
import styles from "./loader.module.css";

const Loader = ({ onFinish }) => {
  const text = "<MAHMOOD/>";
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    const text = "<MAHMOOD/>";
    let index = 0;

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayed(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);

        setTimeout(() => {
          onFinish();
        }, 800);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className={styles.loader}>
      <h1>{displayed}</h1>
    </div>
  );
};

export default Loader;
