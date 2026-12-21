import { render, Dynamic } from "solid-js/web";
import {
  For,
  Show,
  createSignal,
  createEffect,
  onMount,
  onCleanup,
} from "solid-js";
import {
  Cloud,
  Server,
  Activity,
  GitBranch,
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Terminal,
  Container,
  Network,
  Box,
  Check,
  Plus,
  Rotate3d,
  Layers,
} from "lucide-solid";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import Artwork from "./Cloud";
const topics = [
  {
    title: "AWS 클라우드",
    description:
      "외부에 공개할 서버와 내부망에 둘 서버를 구분하고, 필요한 포트만 열어 접근을 제어합니다.",
    stack: "VPC · EC2 · IAM",
    task: "퍼블릭 서브넷과 프라이빗 서브넷을 만들고 각각의 라우팅 테이블을 비교해 보기",
  },
  {
    title: "배포 자동화",
    description:
      "코드를 푸시하면 테스트가 실행되고, 통과한 코드만 컨테이너 이미지로 빌드되도록 실습합니다.",
    stack: "GitHub Actions · Docker",
    task: "테스트가 실패하면 Docker 이미지 빌드 단계가 실행되지 않는지 확인하기",
  },
  {
    title: "모니터링과 장애 대응",
    description:
      "서버 응답이 느려진 시점의 CPU 사용률과 애플리케이션 로그를 비교해 원인을 좁혀 봅니다.",
    stack: "Linux · CloudWatch",
    task: "CloudWatch에서 CPU 사용률이 임계값을 넘을 때 알림을 보내는 경보 만들기",
  },
];
const github = "https://github.com/crc1217dev";
const icons = [Cloud, GitBranch, Activity];
const tech = [
  [Cloud, "AWS"],
  [Terminal, "Linux"],
  [Container, "Docker"],
  [GitBranch, "GitHub Actions"],
  [Activity, "CloudWatch"],
  [Network, "VPC"],
  [Server, "EC2"],
  [Box, "IAM"],
];
function Planet(props) {
  let canvas,
    dead = false;
  const [scene, setScene] = createSignal();
  onMount(async () => {
    const { globe } = await import("./globe");
    if (!dead) setScene(globe(canvas));
  });
  createEffect(() => scene()?.motion(props.playing));
  onCleanup(() => {
    dead = true;
    scene()?.dispose();
  });
  return (
    <div class="space">
      <div class="orbit" aria-hidden="true">
        <i />
        <i />
      </div>
      <canvas
        ref={canvas}
        aria-label="도시 간 연결 경로를 표시한 3D 지구본"
        role="img"
      />
      <div class="controls">
        <button aria-label="왼쪽으로 회전" onClick={() => scene()?.turn(-0.45)}>
          <ChevronLeft />
        </button>
        <span>
          <Rotate3d size={17} /> DRAG TO ROTATE
        </span>
        <button
          aria-label="오른쪽으로 회전"
          onClick={() => scene()?.turn(0.45)}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
function App() {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const [playing, setPlaying] = createSignal(!media.matches);
  const sync = () => setPlaying(!media.matches);
  media.addEventListener("change", sync);
  onCleanup(() => media.removeEventListener("change", sync));
  const [open, setOpen] = createSignal(-1);
  const [done, setDone] = createSignal(
    topics.map((_, i) => {
      try {
        return localStorage.getItem("lab-" + i) === "true";
      } catch {
        return false;
      }
    }),
  );
  function toggle(i) {
    setDone((old) => old.map((v, n) => (n === i ? !v : v)));
    try {
      localStorage.setItem("lab-" + i, String(done()[i]));
    } catch {}
  }
  return (
    <div id="top" classList={{ paused: !playing() }}>
      <a class="skip" href="#intro">
        본문으로 건너뛰기
      </a>
      <header>
        <div class="wrap row">
          <a class="brand" href="#top">
            <Terminal />
            crc1217dev
          </a>
          <nav>
            <a href="#intro">소개</a>
            <a href="#stack">기술 스택</a>
            <a href="#labs">실습실</a>
          </nav>
          <div class="row">
            <button
              class="motion"
              aria-label={
                playing() ? "애니메이션 일시 정지" : "애니메이션 재생"
              }
              onClick={() => setPlaying(!playing())}
            >
              <Show when={playing()} fallback={<Play size={17} />}>
                <Pause size={17} />
              </Show>
            </button>
            <a class="link" href={github}>
              GitHub <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </header>
      <main id="intro">
        <section class="hero wrap">
          <div class="copy">
            <div class="eyebrow">
              <i /> JUNIOR DEVELOPER
            </div>
            <h1>
              Cloud <em>&amp;</em>
              <br />
              <strong>DevOps</strong>
              <b>.</b>
            </h1>
            <p>
              안녕하세요, <strong>crc1217dev</strong>입니다.
              <br />
              AWS 클라우드와 배포 자동화를 공부하며 안정적인 서비스를 만드는
              인프라 엔지니어를 꿈꿉니다.
            </p>
            <div class="actions">
              <a class="z-button primary" href="#labs">
                실습 둘러보기 <ArrowDown size={19} />
              </a>
              <a class="z-button secondary" href={github + "?tab=repositories"}>
                GitHub 저장소 <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <Planet playing={playing()} />
        </section>
        <section id="stack" aria-label="기술 스택">
          <div class="track">
            <For each={[0, 1]}>
              {(n) => (
                <div aria-hidden={n === 1}>
                  <For each={tech}>
                    {([icon, name]) => (
                      <span>
                        <Dynamic component={icon} />
                        {name}
                      </span>
                    )}
                  </For>
                </div>
              )}
            </For>
          </div>
        </section>
        <section id="labs" class="wrap">
          <div class="eyebrow">
            <Layers size={17} /> LEARNING LABS
          </div>
          <div class="row">
            <h2>클라우드 실습실</h2>
            <span aria-live="polite">
              실습 완료 {done().filter(Boolean).length} / 3
            </span>
          </div>
          <div class="cards">
            <For each={topics}>
              {(topic, index) => {
                const i = index(),
                  expanded = () => open() === i;
                return (
                  <article class="z-card">
                    <Artwork index={i} />
                    <div class="body">
                      <small>
                        <Dynamic component={icons[i]} size={18} />
                        {topic.stack}
                      </small>
                      <h3>{topic.title}</h3>
                      <p>{topic.description}</p>
                      <button
                        class="expand"
                        aria-label={topic.title + " 실습 과제"}
                        aria-controls={"task" + i}
                        aria-expanded={expanded()}
                        onClick={() => setOpen(expanded() ? -1 : i)}
                      >
                        {done()[i] ? "실습 완료" : "실습 과제"}
                        <Plus size={20} />
                      </button>
                      <div class="task" id={"task" + i} inert={!expanded()}>
                        <div>
                          <p>{topic.task}</p>
                          <button
                            aria-pressed={done()[i]}
                            onClick={() => toggle(i)}
                          >
                            <Check size={16} />
                            {done()[i] ? "완료 취소" : "완료로 표시"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              }}
            </For>
          </div>
        </section>
      </main>
      <footer class="wrap row">
        © crc1217dev
        <a href="#top">
          맨 위로 <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
render(App, document.getElementById("root"));
