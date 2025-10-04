import styles from './Repositories.module.css'

function Repositories({ userRepo }) {
  return (
    <div className={styles.reposContainer}>
      <h3 className={styles.title}>📂 Repositories</h3>
      <ul className={styles.list}>
        {userRepo.map((repo) => (
          <li key={repo.id} className={styles.listItem}>
            <a href={repo.html_url} target="_blank" className={styles.repoLink}>
              {repo.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Repositories;