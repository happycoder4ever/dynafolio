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

export default function Noir({ person }: { person: Person }) {
  return (
    <main className={styles.noir}>
      <header>
        <h1>{person.name}</h1>
        <p className={styles.headline}>{person.headline}</p>
      </header>
      <section className={styles.bio}>{person.bio}</section>
      <section>
        <h2>Projects</h2>
        <ul>
          {person.projects.map((p) => (
            <li key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.description}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.links}>
        {person.links.map((l) => (
          <a key={l.url} href={l.url}>
            {l.label}
          </a>
        ))}
      </section>
    </main>
  );
}
