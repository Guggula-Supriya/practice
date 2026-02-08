import { useState } from "react";

export default function LikeButton() {
  const [count, setCount] = useState(0);

  const handleLike = () => setCount(count + 1);
  const handleUnlike = () => {
    if (count > 0) setCount(count - 1);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <button style={{ ...styles.btn, ...styles.like }} onClick={handleLike}>
          ❤️ Like
        </button>

        <button
          style={{ ...styles.btn, ...styles.unlike }}
          onClick={handleUnlike}
        >
          💔 Unlike
        </button>

        <p style={styles.count}>{count} Likes</p>
      </div>
    </div>
  );
}

/* ✅ STYLES IN SAME FILE */
const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    textAlign: "center",
  },
  btn: {
    padding: "12px 24px",
    fontSize: "16px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    margin: "20px",
    color: "white",
    transition: "0.3s",
  },
  like: {
    backgroundColor: "blue",
  },
  unlike: {
    backgroundColor: "gray",
  },
  count: {
    marginTop: "20px",
    fontSize: "18px",
  },
};
