import styles from "./UserCard.module.css";

function UserCard({ userData }) {
  return (
    <div className={styles.card}>
      <img
        src={userData.avatar_url}
        alt={userData.login}
        className={styles.avatar}
      />
      <h2 className={styles.name}>{userData.name}</h2>
      <p className={styles.bio}>{userData.bio}</p>

      <div className={styles.stats}>
        <span>Followers: {userData.followers}</span>
        <span>Following: {userData.following}</span>
      </div>

      <a href={userData.html_url} target="_blank" className={styles.link}>
        Visit Profile
      </a>
    </div>
  );
}

export default UserCard;
