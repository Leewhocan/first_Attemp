export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__col">
            <a
              className="logo"
              href="#top"
              aria-label="AI-Driven Analyst — наверх"
            >
              <span className="logo__mark" aria-hidden="true">
                AI
              </span>
              <span className="logo__text">
                AI-Driven Analyst
                <small>от промпта до агента</small>
              </span>
            </a>
            <p className="footer__about">
              Курс для аналитиков, которые хотят проектировать AI-решения, а не
              просто отвечать на запросы бизнеса.
            </p>
            <ul className="socials" aria-label="Мы в соцсетях">
              <li>
                <a href="#social" aria-label="Telegram (заглушка)">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M21.9 4.3 19 19.4c-.2 1-.8 1.2-1.6.8l-4.5-3.3-2.2 2.1c-.2.2-.5.4-.9.4l.3-4.5 8.2-7.4c.4-.3-.1-.5-.6-.2L6.6 12.8 2.7 11.6c-1-.3-1-1 .2-1.4l18-6.9c.7-.3 1.3.2 1 1Z" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="#social" aria-label="YouTube (заглушка)">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M22 12s0-3.2-.4-4.7c-.2-.9-.9-1.5-1.7-1.7C18.3 5.2 12 5.2 12 5.2s-6.3 0-7.9.4c-.8.2-1.5.8-1.7 1.7C2 8.8 2 12 2 12s0 3.2.4 4.7c.2.9.9 1.5 1.7 1.7 1.6.4 7.9.4 7.9.4s6.3 0 7.9-.4c.8-.2 1.5-.8 1.7-1.7.4-1.5.4-4.7.4-4.7ZM10 15.5v-7l6 3.5-6 3.5Z" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="#social" aria-label="GitHub (заглушка)">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="#social" aria-label="LinkedIn (заглушка)">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21 8.65 22 10.6 22 13.6V21h-4v-6.6c0-1.6-.6-2.7-2-2.7-1.2 0-1.9.8-2.2 1.6-.1.3-.13.7-.13 1.1V21h-4V9Z" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>

          <nav className="footer__col" aria-label="Разделы курса">
            <h4>Курс</h4>
            <ul className="footer__links">
              <li>
                <a href="#skills">Навыки</a>
              </li>
              <li>
                <a href="#result">Результат</a>
              </li>
              <li>
                <a href="#program">Программа</a>
              </li>
              <li>
                <a href="#signup">Записаться</a>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Документы и поддержка">
            <h4>Документы</h4>
            <ul className="footer__links">
              <li>
                <a href="#privacy">Политика конфиденциальности</a>
              </li>
              <li>
                <a href="#terms">Пользовательское соглашение</a>
              </li>
              <li>
                <a href="#offer">Договор-оферта</a>
              </li>
              <li>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p style={{ margin: 0 }}>
            © {year} AI-Driven Analyst. Все права защищены.
          </p>
          <p style={{ margin: 0 }}>
            Информация на странице не является публичной офертой.
          </p>
        </div>
      </div>
    </footer>
  );
}
