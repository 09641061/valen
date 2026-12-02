import styles from "./landing-page.module.css";

const ABOUT_TEAM_EMBED_URL = "https://www.youtube.com/embed/QO6oKW6BTkk";

export function AboutTeamSection() {
  return (
    <section
      id="about-the-team"
      className={styles.workflow}
      aria-labelledby="about-team-title"
    >
      <div className={styles.sectionIntro}>
        <div>
          <p className={styles.eyebrow}>About the team</p>
          <h2 id="about-team-title">Meet the people behind Takodu.</h2>
        </div>
        <p>
          Watch our team share how Takodu was designed, built, and validated
          for appointment-based small businesses.
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="aspect-video w-full">
          <iframe
            className="h-full w-full"
            src={ABOUT_TEAM_EMBED_URL}
            title="Takodu Industries — About the Team"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
