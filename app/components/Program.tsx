"use client";

import { useState, useEffect, useRef } from "react";

const modulesData = [
  {
    id: 1,
    title: "Основы AI-инжиниринга",
    meta: "Промптинг · API · Code Interpreter · NLP",
    topics: [
      {
        title: "Продвинутый промптинг и API",
        text: "Работа с LLM как разработчик: Zero-shot/Few-shot, Chain of Thought, получение валидного JSON.",
        tags: [
          "OpenAI/Anthropic API",
          "Pydantic (Instructor)",
          "Prompt Chaining",
        ],
      },
      {
        title: "Code Interpreter и ускорение разработки",
        text: "Среда IDE, в которой SQL и Python пишутся в 2–3 раза быстрее, и паттерн Code Interpreter.",
        tags: ["Cursor IDE", "PandasAI concept"],
      },
      {
        title: "NLP для неструктурированных данных",
        text: "Автоматическая чистка, классификация отзывов и тикетов — без сложных ML-моделей.",
        tags: ["Scikit-LLM", "Tokenizers", "Embeddings"],
      },
    ],
    outcome: [
      {
        kicker: "🚀 Проект модуля",
        text: "«AI Data Cleaner & Parser» — скрипт на Python, берущий «грязный» CSV/Excel и выдающий готовый к анализу датасет.",
      },
      {
        kicker: "🎯 Результат модуля",
        text: "Сокращение времени на код и SQL на 50%, программная обработка тысяч строк текста за минуты.",
      },
    ],
  },
  {
    id: 2,
    title: "RAG-архитектуры и интеграции",
    meta: "Векторные БД · n8n · Function Calling",
    topics: [
      {
        title: "Построение RAG (Базы знаний)",
        text: "Семантический поиск по корпоративной документации и приёмы, позволяющие избегать галлюцинаций.",
        tags: [
          "Vector DBs (Chroma/Qdrant)",
          "Embeddings",
          "Ragas",
          "LangChain",
        ],
      },
      {
        title: "Low-code оркестрация в n8n",
        text: "Связывание сервисов в единый поток: Webhook → AI → Telegram/Email.",
        tags: ["n8n", "Telegram Bot API", "Google Sheets Integration"],
      },
      {
        title: "Function Calling",
        text: "Модель сама вызывает нужные функции: «посчитай метрику», «заведи задачу в трекере».",
        tags: ["OpenAI Function Calling", "LangChain Tools"],
      },
    ],
    outcome: [
      {
        kicker: "🚀 Проект модуля",
        text: "«Smart Corporate Bot» — Telegram-бот с подключением к БД, отвечающий на вопросы по метрикам и документации.",
      },
      {
        kicker: "🎯 Результат модуля",
        text: "Создание инструментов самообслуживания и избавление от роли единственного «окна» для запросов.",
      },
    ],
  },
  {
    id: 3,
    title: "Автономные агенты и продукты",
    meta: "LangGraph · MCP · деплой",
    topics: [
      {
        title: "Мультиагентные системы",
        text: "Графы взаимодействия агентов: Аналитик, Критик, Кодер.",
        tags: ["LangGraph", "State Management", "Human-in-the-loop"],
      },
      {
        title: "MCP и современные интеграции",
        text: "Стандарт Model Context Protocol: подключение LLM к локальным файлам и десктопным приложениям.",
        tags: ["MCP", "Claude Desktop"],
      },
      {
        title: "Деплой и упаковка продукта",
        text: "Превращение скриптов в веб-приложения, которыми смогут пользоваться коллеги.",
        tags: ["Streamlit / Gradio", "Docker basics"],
      },
    ],
    outcome: [
      {
        kicker: "🏆 Итоговый проект",
        text: "«Автономный AI-аналитик» — приложение (веб или бот) для мониторинга конкурентов или анализа падения метрик с генерацией гипотез.",
      },
      {
        kicker: "🎯 Результат модуля",
        text: "Владение стеком на стыке с AI и создание законченных микро-продуктов для портфолио.",
      },
    ],
  },
];

export default function Program() {
  const [openModule, setOpenModule] = useState<number | null>(1);
  const panelRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  useEffect(() => {
    // Инициализация высоты для открытых панелей
    Object.keys(panelRefs.current).forEach((key) => {
      const id = parseInt(key);
      const panel = panelRefs.current[id];
      if (panel) {
        if (openModule === id) {
          panel.style.height = "auto";
        } else {
          panel.style.height = "0px";
        }
      }
    });
  }, []);

  const toggleModule = (id: number) => {
    const newOpen = openModule === id ? null : id;
    setOpenModule(newOpen);
  };

  useEffect(() => {
    // Обновление высоты при открытии/закрытии
    modulesData.forEach((mod) => {
      const panel = panelRefs.current[mod.id];
      if (!panel) return;

      if (openModule === mod.id) {
        panel.style.height = panel.scrollHeight + "px";
        setTimeout(() => {
          panel.style.height = "auto";
        }, 400);
      } else {
        panel.style.height = panel.scrollHeight + "px";
        requestAnimationFrame(() => {
          panel.style.height = "0px";
        });
      }
    });
  }, [openModule]);

  return (
    <section
      className="section program"
      id="program"
      aria-labelledby="program-title"
    >
      <div className="container">
        <p className="eyebrow reveal">Программа</p>
        <h2
          className="section__title reveal"
          id="program-title"
          style={{ "--delay": "60ms" } as React.CSSProperties}
        >
          Программа курса: от фундамента до{" "}
          <span className="grad-text">автономных агентов</span>
        </h2>
        <p
          className="section__lead reveal"
          style={{ "--delay": "120ms" } as React.CSSProperties}
        >
          Три модуля, выстроенных по принципу «навык → инструмент → проект».
          Нажмите на модуль, чтобы раскрыть детали.
        </p>

        <div className="accordion" id="accordion">
          {modulesData.map((mod, index) => (
            <article
              key={mod.id}
              className={`module reveal ${openModule === mod.id ? "is-open" : ""}`}
              style={{ "--delay": `${index * 80}ms` } as React.CSSProperties}
            >
              <h3 className="module__head">
                <button
                  className="module__btn"
                  type="button"
                  aria-expanded={openModule === mod.id}
                  onClick={() => toggleModule(mod.id)}
                >
                  <span className="module__num" aria-hidden="true">
                    {String(mod.id).padStart(2, "0")}
                  </span>
                  <span className="module__titles">
                    <span className="module__title">
                      Модуль {mod.id}. {mod.title}
                    </span>
                    <span className="module__meta">{mod.meta}</span>
                  </span>
                  <svg
                    className="module__chev"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </h3>
              <div
                className="module__panel"
                ref={(el) => {
                  panelRefs.current[mod.id] = el;
                }}
                style={{ height: openModule === mod.id ? "auto" : "0px" }}
              >
                <div className="module__inner">
                  <ul className="topics">
                    {mod.topics.map((topic, ti) => (
                      <li className="topic" key={ti}>
                        <h4 className="topic__title">{topic.title}</h4>
                        <p className="topic__text">{topic.text}</p>
                        <div className="topic__tools">
                          {topic.tags.map((tag, tagi) => (
                            <span className="tag" key={tagi}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="outcome">
                    {mod.outcome.map((item, oi) => (
                      <div className="outcome__item" key={oi}>
                        <p className="outcome__kicker">{item.kicker}</p>
                        <p>{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
