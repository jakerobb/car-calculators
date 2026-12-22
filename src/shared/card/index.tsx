import React from "react";
import clsx from "clsx";
import styles from "./card.module.css";

type CardProps = {
  title?: string
  children: React.ReactNode
  className?: string
};

export default function Card({title, children, className}: CardProps) {
  return (
    <div className={clsx(styles.card, className)}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div>{children}</div>
    </div>
  );
}
