import styles from "../Styles/Shimmers.module.css";

/**
 * Props:
 * - lines: number of text lines (default 3)
 * - widths: array of CSS widths (like ['100%', '90%', '60%']) or a single value
 * - lineHeight: CSS height of each line (default '12px')
 * - avatar: false | 'circle' | 'square' (default false)
 * - avatarSize: size in px (default 40)
 */
export default function ShimmerText({
  lines = 3,
  widths = ["100%", "90%", "60%"],
  lineHeight = "12px",
  avatar = false,
  avatarSize = 40,
}) {
  // normalize widths to an array as long as lines
  const widthArr =
    typeof widths === "string" ? Array(lines).fill(widths) : widths.slice(0, lines);
  while (widthArr.length < lines) widthArr.push("100%");

  return (
    <div className={styles.wrapper}>
      {avatar && (
        <div
          className={`${styles.avatar} ${
            avatar === "circle" ? styles.avatarCircle : styles.avatarSquare
          }`}
          style={{ width: avatarSize, height: avatarSize }}
        />
      )}

      <div className={styles.content}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={styles.line}
            style={{ width: widthArr[i], height: lineHeight }}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}
