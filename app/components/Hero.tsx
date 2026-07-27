"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = marqueeRef.current;
    if (track) {
      const clone = track.cloneNode(true) as HTMLElement;
      clone.setAttribute("aria-hidden", "true");
      while (clone.firstChild) {
        track.appendChild(clone.firstChild);
      }
    }
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid"></div>
        <div className="glow glow--violet hero__glow-1"></div>
        <div className="glow glow--cyan hero__glow-2"></div>
        <div className="hero__scan"></div>
      </div>

      <div className="container">
        <div className="hero__inner">
          <div>
            <p className="eyebrow reveal">Практический курс для аналитиков</p>

            <h1
              className="reveal"
              style={{ "--delay": "80ms" } as React.CSSProperties}
            >
              <span>AI-Driven Analyst:</span>
              <span className="grad-text">От промпта до агента</span>
            </h1>

            <p
              className="hero__sub reveal"
              style={{ "--delay": "160ms" } as React.CSSProperties}
            >
              Станьте архитектором аналитических решений с помощью AI. Сократите
              рутину в 2 раза и создавайте инструменты самообслуживания для
              бизнеса.
            </p>

            <div
              className="hero__actions reveal"
              style={{ "--delay": "240ms" } as React.CSSProperties}
            >
              <a className="btn btn--primary" href="#signup">
                Записаться на курс
                <svg
                  className="btn__icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="btn btn--ghost" href="#program">
                Смотреть программу
              </a>
            </div>

            <p
              className="hero__note reveal"
              style={{ "--delay": "300ms" } as React.CSSProperties}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <b>3 проекта в портфолио</b>&nbsp;— каждый модуль заканчивается
              работающим продуктом
            </p>

            <ul
              className="hero__stats reveal"
              style={{ "--delay": "360ms" } as React.CSSProperties}
            >
              <li className="stat">
                <span className="stat__num">×2</span>
                <span className="stat__label">меньше рутины</span>
              </li>
              <li className="stat">
                <span className="stat__num">×3</span>
                <span className="stat__label">скорость кода и SQL</span>
              </li>
              <li className="stat">
                <span className="stat__num">3</span>
                <span className="stat__label">модуля от базы до агентов</span>
              </li>
              <li className="stat">
                <span className="stat__num">0</span>
                <span className="stat__label">бэкенд-разработчиков нужно</span>
              </li>
            </ul>
          </div>

          <div
            className="code-window reveal"
            style={{ "--delay": "420ms" } as React.CSSProperties}
            aria-hidden="true"
          >
            <div className="code-window__bar">
              <span className="dot dot--r"></span>
              <span className="dot dot--y"></span>
              <span className="dot dot--g"></span>
              <span className="code-window__name">autonomous_analyst.py</span>
            </div>
            <pre>
              <code>
                {`# Модуль 3 · агент, который сам находит причину падения метрики
from langgraph.graph import StateGraph
from instructor import patch

class Hypothesis(BaseModel):
    metric: str
    cause:  str
    confidence: float

graph = StateGraph(AnalystState)
graph.add_node("retriever", rag_search)
graph.add_node("analyst",   make_hypotheses)
graph.add_node("critic",    validate)

agent = graph.compile()
agent.invoke({"task": "DAU -12% w/w"})`}
              </code>
            </pre>
            <div className="code-window__out">
              &gt; hypothesis:{" "}
              <b>«iOS 17.4 + релиз 4.21 → падение конверсии в онбординге»</b>
              <br />
              &gt; confidence: <b>0.87</b> · sources: 3 · time: <b>00:00:41</b>
              <span className="caret"></span>
            </div>
          </div>
        </div>

        <div
          className="marquee reveal"
          style={{ "--delay": "480ms" } as React.CSSProperties}
          aria-label="Стек курса"
        >
          <div className="marquee__track" id="marqueeTrack" ref={marqueeRef}>
            <span className="chip">OpenAI API</span>
            <span className="chip">Anthropic API</span>
            <span className="chip">LangChain</span>
            <span className="chip">LangGraph</span>
            <span className="chip">Pydantic / Instructor</span>
            <span className="chip">ChromaDB</span>
            <span className="chip">Qdrant</span>
            <span className="chip">Embeddings</span>
            <span className="chip">Ragas</span>
            <span className="chip">n8n</span>
            <span className="chip">Telegram Bot API</span>
            <span className="chip">Google Sheets</span>
            <span className="chip">Function Calling</span>
            <span className="chip">MCP</span>
            <span className="chip">Cursor IDE</span>
            <span className="chip">Scikit-LLM</span>
            <span className="chip">Streamlit</span>
            <span className="chip">Gradio</span>
            <span className="chip">Docker</span>
          </div>
        </div>
      </div>
    </section>
  );
}
