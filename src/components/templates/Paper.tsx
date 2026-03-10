import styles from "./templates.module.css";

type Project = { title: string; description: string };
type Link = { label: string; url: string };
type Person = {
  name: string;
  headline: string;
  bio: string;
  projects: Project[];
  links: Link[];
};

export default function Paper({ person }: { person: Person }) {
  return (
    <main className={styles.paper}>
      <header>
        <div className={styles.badge}>Portfolio</div>
        <h1>{person.name}</h1>
        <p className={styles.headline}>{person.headline}</p>
      </header>
      <section className={styles.bio}>{person.bio}</section>
      <section className={styles.cards}>
        {person.projects.map((p) => (
          <article key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </article>
        ))}
      </section>
      <footer className={styles.links}>
        {person.links.map((l) => (
          <a key={l.url} href={l.url}>
            {l.label}
          </a>
        ))}
      </footer>
    </main>
  );
}
