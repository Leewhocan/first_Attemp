"use client";

import { useEffect, useRef } from "react";

export default function Result() {
  const compareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Анимация чисел при появлении
    const counters = document.querySelectorAll("[data-count]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const to = parseFloat(el.dataset.count || "0");
            const prefix = el.dataset.prefix || "";
            const suffix = el.dataset.suffix || "";
            let start = performance.now();
            const dur = 1200;

            const step = (now: number) => {
              const p = Math.min((now - start) / dur, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              el.textContent = prefix + Math.round(to * eased) + suffix;
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.6 },
    );

    counters.forEach((c) => observer.observe(c));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section result"
      id="result"
      aria-labelledby="result-title"
    >
      <div className="glow glow--violet result__glow" aria-hidden="true"></div>
      <div className="container">
        <p className="eyebrow reveal">Результат</p>
        <h2
          className="section__title reveal"
          id="result-title"
          style={{ "--delay": "60ms" } as React.CSSProperties}
        >
          Из «исполнителя запросов» — в{" "}
          <span className="grad-text">архитектора решений</span>
        </h2>

        <blockquote
          className="result__quote reveal"
          style={{ "--delay": "120ms" } as React.CSSProperties}
        >
          Вы перестанете быть просто <strong>«исполнителем запросов»</strong> и
          станете
          <strong>архитектором аналитических решений</strong>. Вы сократите
          время на рутину минимум в 2 раза и сможете создавать инструменты
          самообслуживания (Self-service) для заказчиков.
        </blockquote>

        <ul
          className="metrics reveal"
          style={{ "--delay": "180ms" } as React.CSSProperties}
        >
          <li className="metric">
            <span className="metric__num" data-count="90" data-suffix="%">
              0%
            </span>
            <span className="metric__label">
              кода пишет модель — вы валидируете логику
            </span>
          </li>
          <li className="metric">
            <span className="metric__num" data-count="5" data-suffix=" мин">
              0 мин
            </span>
            <span className="metric__label">на гипотезы вместо 2–4 часов</span>
          </li>
          <li className="metric">
            <span className="metric__num" data-count="2" data-prefix="×">
              ×0
            </span>
            <span className="metric__label">меньше времени на рутину</span>
          </li>
          <li className="metric">
            <span className="metric__num" data-count="1" data-suffix=" вечер">
              0
            </span>
            <span className="metric__label">
              до рабочего бота с доступом к БД
            </span>
          </li>
        </ul>

        <h3 className="visually-hidden">
          Сравнение рабочих процессов до и после курса
        </h3>

        <div className="compare__head reveal" aria-hidden="true">
          <span>Задача</span>
          <span>❌ До курса</span>
          <span>✅ После курса</span>
        </div>

        <div className="compare" id="compare" ref={compareRef}>
          {[
            {
              emoji: "💻",
              label: "Написание SQL/Python",
              before:
                "Трата времени на синтаксис, гугление ошибок, ручная оптимизация.",
              after:
                "Генерация + Ревью: модель пишет 90% кода, вы только валидируете логику. Скорость x3.",
            },
            {
              emoji: "🔍",
              label: "Ad-hoc запросы",
              before: "2–4 часа ручного копания в логах.",
              after:
                "AI-Ассистент проверяет разрезы, релизы и алерты, выдавая гипотезы за 5 минут.",
            },
            {
              emoji: "💬",
              label: "Анализ текстов",
              before: "Ручная разметка 1000 отзывов в Excel.",
              after:
                "NLP-пайплайн: автоматическая кластеризация, сентимент-анализ и тегирование через API за минуты.",
            },
            {
              emoji: "📚",
              label: "База знаний",
              before: "Поиск формул по разрозненным страницам Confluence/Wiki.",
              after: "RAG-бот: мгновенный ответ со ссылкой на источник.",
            },
            {
              emoji: "🛠️",
              label: "Инструменты",
              before: "Ожидание бэкенд-разработки месяцами.",
              after:
                "n8n + Python: рабочий бот с подключением к БД за один вечер.",
            },
          ].map((item, index) => (
            <details
              className="crow reveal"
              key={index}
              open={index === 0}
              style={{ "--delay": `${index * 60}ms` } as React.CSSProperties}
            >
              <summary className="crow__task">
                <span className="crow__emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                <span className="crow__label">{item.label}</span>
                <svg
                  className="crow__chev"
                  width="20"
                  height="20"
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
              </summary>
              <div className="crow__body">
                <div className="cell cell--before">
                  <span className="cell__label">До</span>
                  <p>{item.before}</p>
                </div>
                <div className="cell cell--after">
                  <span className="cell__label">После</span>
                  <p>{item.after}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
