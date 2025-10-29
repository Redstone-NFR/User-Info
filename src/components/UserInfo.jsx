import React, { useState } from "react";
import styles from "./userinfo.module.css";

export default function UserInfo({ name, city, age }) {
  const [localAge, setLocalAge] = useState(age);

  return (
    <div className={styles.card}>
      <h2 className={styles.name}>{name}</h2>
      <p className={styles.detail}>
        <strong>شهر:</strong> {city}
      </p>
      <p className={styles.detail}>
        <strong>سن:</strong> {localAge}
      </p>
      <div className={styles.actions}>
        <button
          className={styles.button}
          onClick={() => setLocalAge((s) => s + 1)}
          aria-label={`Increase age for ${name}`}
        >
          <p>افزایش سن</p>
        </button>
      </div>
    </div>
  );
}
