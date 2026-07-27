"use client";

export default function Skills() {
  return (
    <section
      className="section skills"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <p className="eyebrow reveal">Hard &amp; Soft Skills</p>
        <h2
          className="section__title reveal"
          id="skills-title"
          style={{ "--delay": "60ms" } as React.CSSProperties}
        >
          После курса в вашем резюме появятся{" "}
          <span className="grad-text">компетенции</span>
        </h2>
        <p
          className="section__lead reveal"
          style={{ "--delay": "120ms" } as React.CSSProperties}
        >
          Не «пробовал ChatGPT», а инженерные навыки: проектирование,
          надёжность, интеграции и продуктовое мышление на стыке аналитики и AI.
        </p>

        <ul className="cards" id="skillCards">
          <li className="card reveal">
            <div className="card__icon" aria-hidden="true">
              🧠
            </div>
            <h3 className="card__title">AI Engineering &amp; Architecture</h3>
            <p className="card__text">
              Глубокое понимание работы LLM (Context window, Tokens,
              Temperature). Проектирование цепочек (Chains) и агентных систем.
            </p>
            <div className="card__tags">
              <span className="tag">Context window</span>
              <span className="tag">Tokens</span>
              <span className="tag">Chains</span>
            </div>
          </li>

          <li
            className="card reveal"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            <div className="card__icon" aria-hidden="true">
              🎯
            </div>
            <h3 className="card__title">Prompt Engineering 2.0</h3>
            <p className="card__text">
              Chain-of-Thought, Few-Shot, получение строго структурированных
              данных (JSON) от нейросети.
            </p>
            <div className="card__tags">
              <span className="tag">Chain-of-Thought</span>
              <span className="tag">Few-Shot</span>
              <span className="tag">JSON mode</span>
            </div>
          </li>

          <li
            className="card reveal"
            style={{ "--delay": "160ms" } as React.CSSProperties}
          >
            <div className="card__icon" aria-hidden="true">
              🐍
            </div>
            <h3 className="card__title">Python for AI</h3>
            <p className="card__text">
              LangChain, LangGraph, Pydantic (Instructor) для надёжных
              приложений.
            </p>
            <div className="card__tags">
              <span className="tag">LangChain</span>
              <span className="tag">LangGraph</span>
              <span className="tag">Instructor</span>
            </div>
          </li>

          <li
            className="card reveal"
            style={{ "--delay": "240ms" } as React.CSSProperties}
          >
            <div className="card__icon" aria-hidden="true">
              📚
            </div>
            <h3 className="card__title">
              RAG (Retrieval Augmented Generation)
            </h3>
            <p className="card__text">
              Системы поиска по базе знаний (ChromaDB/Qdrant) и эмбеддинги.
            </p>
            <div className="card__tags">
              <span className="tag">ChromaDB</span>
              <span className="tag">Qdrant</span>
              <span className="tag">Embeddings</span>
            </div>
          </li>

          <li
            className="card reveal"
            style={{ "--delay": "320ms" } as React.CSSProperties}
          >
            <div className="card__icon" aria-hidden="true">
              ⚙️
            </div>
            <h3 className="card__title">Low-Code Automation (n8n)</h3>
            <p className="card__text">
              ETL-процессы, вебхуки, интеграции (Telegram, Google Sheets, Slack,
              БД) без бэкенда.
            </p>
            <div className="card__tags">
              <span className="tag">n8n</span>
              <span className="tag">Webhooks</span>
              <span className="tag">ETL</span>
            </div>
          </li>

          <li
            className="card reveal"
            style={{ "--delay": "400ms" } as React.CSSProperties}
          >
            <div className="card__icon" aria-hidden="true">
              🧹
            </div>
            <h3 className="card__title">Data Processing with AI</h3>
            <p className="card__text">
              Автоматическая чистка данных и генерация кода для аналитики (Code
              Interpreter).
            </p>
            <div className="card__tags">
              <span className="tag">Code Interpreter</span>
              <span className="tag">Pandas</span>
              <span className="tag">NLP</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
