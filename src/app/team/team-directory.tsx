"use client";

import { useState } from "react";
import { batches, rosters, type Batch } from "@/content/team-rosters";
import styles from "./team.module.css";

export function TeamDirectory(): React.JSX.Element {
  const [batch, setBatch] = useState<Batch>("28");
  const members = rosters[batch];
  return (
    <section className={styles.directory}>
      <aside className={styles.sidebar} aria-label="Batch selection">
        <h1>Meet the team</h1>
        <div className={styles.shortcuts}>
          {batches.slice(-3).map((year) => (
            <button
              type="button"
              key={year}
              aria-pressed={batch === year}
              onClick={() => setBatch(year)}
            >
              Batch of ’{year}
            </button>
          ))}
        </div>
        <label htmlFor="batch-selector">All batches</label>
        <select
          id="batch-selector"
          value={batch}
          onChange={(event) => {
            const year = batches.find((value) => value === event.target.value);
            if (year) setBatch(year);
          }}
        >
          {batches.map((year) => (
            <option key={year} value={year}>
              Batch of ’{year}
            </option>
          ))}
        </select>
      </aside>
      <div>
        <h2 className={styles.heading} aria-live="polite">
          Batch of ’{batch}
        </h2>
        {!members && <p className={styles.pending}>Roster pending</p>}
        <ul className={styles.grid} aria-label={`Batch of ’${batch} placards`}>
          {members
            ? members.map(([name, role], index) => (
                <li className={styles.card} key={`${name}-${index}`}>
                  <span aria-hidden="true" className={styles.portrait}>
                    {name
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((word) => word.charAt(0))
                      .join("")}
                  </span>
                  <div>
                    <h3>{name}</h3>
                    <p className={styles.role}>{role}</p>
                    <small>Batch of ’{batch}</small>
                  </div>
                </li>
              ))
            : Array.from({ length: 8 }, (_, index) => (
                <li
                  key={index}
                  className={styles.card}
                  aria-label="Empty member placard"
                >
                  <span className={styles.portrait} aria-hidden="true" />
                  <div className={styles.lines} aria-hidden="true">
                    <i />
                    <i />
                  </div>
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}