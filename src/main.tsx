import { createRoot } from "react-dom/client";
import { AudioLines, Ear, Music4, Wind } from "lucide-react";
import { chinese, switchLanguage, t } from "./lib/i18n";
import { PitchEcho } from "./routes/pitch-echo";
import { Practice } from "./routes/pitch-practice";
import { Recorder, Whistle } from "./routes/instruments";
import "./styles.css";

const h = t.home;
const tools = [
  {
    path: "/pitch-echo",
    title: h.pitchEcho,
    desc: h.pitchEchoDesc,
    icon: AudioLines,
    Page: PitchEcho,
  },
  {
    path: "/pitch-practice",
    title: h.pitchPractice,
    desc: h.pitchPracticeDesc,
    icon: Ear,
    Page: Practice,
  },
  {
    path: "/recorder",
    title: h.recorder,
    desc: h.recorderDesc,
    icon: Wind,
    Page: Recorder,
  },
  {
    path: "/tin-whistle",
    title: h.tinWhistle,
    desc: h.tinWhistleDesc,
    icon: Music4,
    Page: Whistle,
  },
];
const path = location.pathname.replace(/\/+$/, "");
const tool = tools.find((item) => item.path === path);
const title = tool?.title ?? (path ? t.common.missing : h.title);
document.title = path ? title + " · " + h.title : title;

createRoot(document.getElementById("root")!).render(
  <>
    <header className="bg-white shadow-sm">
      <nav className="flex min-h-16 flex-wrap items-center justify-between gap-3">
        <a className="font-bold text-teal-800" href="/">
          {h.title}
        </a>
        {tool && (
          <div className="flex gap-2">
            {tools.map(({ path, title, icon: Icon }) => (
              <a
                key={path}
                href={path}
                aria-label={title}
                title={title}
                aria-current={path === tool.path ? "page" : undefined}
                className="rounded p-1 hover:bg-teal-50 aria-current:bg-teal-100"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        )}
        <button className="secondary" onClick={switchLanguage}>
          {chinese ? "English" : "简体中文"}
        </button>
      </nav>
    </header>
    <main className="grid gap-5 py-8">
      <h1 className="text-2xl font-bold">{title}</h1>
      {tool ? (
        <tool.Page />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map(({ path, title, desc, icon: Icon }) => (
            <a
              key={path}
              href={path}
              className="rounded-xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <Icon
                className="mb-4 rounded-lg bg-teal-100 p-2 text-teal-800"
                size={44}
              />
              <h2 className="font-semibold">{title}</h2>
              <p>{desc}</p>
            </a>
          ))}
        </div>
      )}
    </main>
  </>,
);
