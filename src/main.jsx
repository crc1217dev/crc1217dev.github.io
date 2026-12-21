import { render } from "solid-js/web";
import { For, createSignal, createUniqueId } from "solid-js";
import Cloud from "./Cloud";
import "./style.css";

const topics = [
  {
    icon: "M6 19a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8Z",
    title: "AWS 클라우드",
    description:
      "외부에 공개할 서버와 내부망에 둘 서버를 구분하고, 필요한 포트만 열어 접근을 제어합니다.",
    stack: "VPC · EC2 · IAM",
    task: "퍼블릭 서브넷과 프라이빗 서브넷을 만들고 각각의 라우팅 테이블을 비교해 보기",
  },
  {
    icon: "M5 8h14l-4-4m4 12H5l4 4M19 8l-4 4M5 16l4-4",
    title: "배포 자동화",
    description:
      "코드를 푸시하면 테스트가 실행되고, 통과한 코드만 컨테이너 이미지로 빌드되도록 실습합니다.",
    stack: "GitHub Actions · Docker",
    task: "테스트가 실패하면 Docker 이미지 빌드 단계가 실행되지 않는지 확인하기",
  },
  {
    icon: "M2 12h5l3-9 4 18 3-9h5",
    title: "모니터링과 장애 대응",
    description:
      "서버 응답이 느려진 시점의 CPU 사용률과 애플리케이션 로그를 비교해 원인을 좁혀 봅니다.",
    stack: "Linux · CloudWatch",
    task: "CloudWatch에서 CPU 사용률이 임계값을 넘을 때 알림을 보내는 경보 만들기",
  },
];

function Topic({ topic }) {
  const [open, setOpen] = createSignal(false);
  const id = createUniqueId();
  return (
    <article class="z-card">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <path d={topic.icon} />
      </svg>
      <h3>{topic.title}</h3>
      <p>{topic.description}</p>
      <small>{topic.stack}</small>
      <button
        type="button"
        class="exercise"
        aria-expanded={open()}
        aria-controls={id}
        aria-label={topic.title + " 실습 과제"}
        onClick={() => setOpen((value) => !value)}
      >
        실습 과제<span aria-hidden="true">{open() ? "−" : "+"}</span>
      </button>
      <p id={id} hidden={!open()}>
        {topic.task}
      </p>
    </article>
  );
}

function App() {
  return (
    <>
      <a class="skip" href="#intro">
        본문으로 건너뛰기
      </a>
      <header>
        <a class="brand" href="#intro">
          <b aria-hidden="true">&gt;_</b>crc1217dev
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#intro">소개</a>
          <a href="#focus">학습 분야</a>
          <a href="https://github.com/crc1217dev">GitHub ↗</a>
        </nav>
      </header>
      <main id="intro">
        <section class="hero" aria-label="소개">
          <div>
            <div class="label">JUNIOR DEVELOPER</div>
            <h1>
              안녕하세요,
              <br />
              <span>crc1217dev</span>입니다<i>.</i>
            </h1>
            <p>
              AWS 클라우드와 DevOps를 공부하는 주니어 개발자입니다. 배포 과정을
              단순하게 만들고 장애 원인을 빠르게 찾는 인프라 엔지니어를 목표로
              합니다.
            </p>
            <div class="actions">
              <a
                class="z-button z-button-primary"
                href="https://github.com/crc1217dev?tab=repositories"
              >
                GitHub 저장소 <span aria-hidden="true">↗</span>
              </a>
              <a class="z-button z-button-outline" href="#focus">
                학습 분야 <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <Cloud />
        </section>
        <section id="focus">
          <h2>지금 공부하는 분야</h2>
          <div class="cards">
            <For each={topics}>{(topic) => <Topic topic={topic} />}</For>
          </div>
        </section>
      </main>
      <footer>
        © crc1217dev<a href="#intro">맨 위로 ↑</a>
      </footer>
    </>
  );
}
render(App, document.getElementById("root"));
