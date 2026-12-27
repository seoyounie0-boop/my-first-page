import { profile } from "./profile";

export default function Home() {
  return (
    <main>
      <section className="wrap hero">
        {/* 명함 모양의 첫 화면 */}
        <div className="card">
          <p className="card-role">{profile.role}</p>
          <h1>{profile.name}</h1>
          <div className="card-foot">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
        <p className="hero-intro">{profile.intro}</p>
      </section>

      <section id="about" className="wrap section">
        <h2>소개</h2>
        <div>
          {profile.about.map((p) => <p key={p}>{p}</p>)}
          <ul className="skills" aria-label="다루는 기술">
            {profile.skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>

      <section id="projects" className="wrap section">
        <h2>프로젝트</h2>
        <ul className="rows">
          {profile.projects.map((p) => (
            <li key={p.title}>
              <div className="row-head">
                <h3>{p.title}</h3>
                <span>{p.period}</span>
              </div>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="career" className="wrap section">
        <h2>경력</h2>
        <ol className="rows">
          {profile.career.map((c) => (
            <li key={c.period} className="career">
              <span>{c.period}</span>
              <div>
                <h3>{c.place}</h3>
                <p>{c.role}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="wrap section">
        <h2>연락</h2>
        <div>
          <p>함께 만들고 싶은 것이 있다면 메일을 보내 주세요.</p>
          <a className="button" href={`mailto:${profile.email}`}>메일 보내기</a>
        </div>
      </section>
    </main>
  );
}
