/* import styles from "./ProfileCard.module.css";

export default function ProfileCard({ name, role, img, stars }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <img src={img} className={styles.photo} alt={name} />
      </div>

      <h3 className={styles.name}>{name}</h3>
      <p className={styles.role}>{role}</p>

      <p className={styles.stars}>
        {"★".repeat(stars)}
        {"☆".repeat(5 - stars)}
      </p>

      <div className={styles.btns}>
        <button className={styles.btn}>About Me</button>
        <button className={`${styles.btn} ${styles.hire}`}>Hire Me</button> //using multiple classes
      </div>
    </div>
  );
} */

export default function ProfileCard({ name, role, img, stars }) {
  return (
    <div style={{
        width: "260px",
        background: "#fff",
        borderRadius: "20px",
        textAlign: "center",
        boxShadow: "0 18px 45px rgba(0,0,0,0.15)",
        overflow: "hidden",
      }}
    >
      <div style={{
          background: "#7a30ff",
          padding: "25px",
        }}
      >
        <img src={img}
          alt={name}
          style={{
            width: "110px",
            height: "110px",
            borderRadius: "50%",
            border: "5px solid #fff",
            objectFit: "cover",
          }}
        />
      </div>

      <h3 style={{
          margin: "25px 0 10px",
          fontSize: "19px",
          fontWeight: "600",
          color: "#000",
        }}>
        {name}
      </h3>

      <p style={{
          fontSize: "14px",
          color: "#666",
          marginBottom: "10px",
        }}>
        {role}
      </p>

      <p style={{
          fontSize: "18px",
          color: "#7a30ff",
        }}>
        {"★".repeat(stars)}
        {"☆".repeat(5 - stars)}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          padding: "20px 0 25px",
        }}
      >
        <button
          style={{
            background: "#7a30ff",
            color: "#fff",
            border: "none",
            padding: "10px 16px",
            borderRadius: "22px",
            cursor: "pointer",
          }}
        >
          About Me
        </button>

        <button
          style={{
            background: "#5a00ff",
            color: "#fff",
            border: "none",
            padding: "10px 16px",
            borderRadius: "22px",
            cursor: "pointer",
          }}
        >
          Hire Me
        </button>
      </div>
    </div>
  );
}


