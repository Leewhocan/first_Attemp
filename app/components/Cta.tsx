"use client";

import { useState, useRef } from "react";

export default function Cta() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    consent: false,
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const validateField = (name: string, value: any): string => {
    switch (name) {
      case "name":
        if (!value) return "Укажите, как к вам обращаться";
        if (value.length < 2) return "Слишком короткое имя";
        return "";
      case "email":
        if (!value) return "Без email мы не сможем прислать программу";
        if (!/^[^\s@]+@[^\s@]+\.[a-zA-Zа-яА-Я]{2,}$/.test(value))
          return "Проверьте формат email";
        return "";
      case "phone":
        if (!value) return "";
        if (value.replace(/\D/g, "").length !== 11)
          return "Телефон должен содержать 11 цифр";
        return "";
      case "consent":
        if (!value) return "Нужно согласие на обработку данных";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: val }));

    // Маска для телефона
    if (name === "phone") {
      let d = value.replace(/\D/g, "");
      if (!d) {
        return;
      }
      if (d[0] === "8") d = "7" + d.slice(1);
      if (d[0] !== "7") d = "7" + d;
      d = d.slice(0, 11);

      let out = "+7";
      if (d.length > 1) out += " (" + d.slice(1, 4);
      if (d.length >= 5) out += ") " + d.slice(4, 7);
      if (d.length >= 8) out += "-" + d.slice(7, 9);
      if (d.length >= 10) out += "-" + d.slice(9, 11);
      setFormData((prev) => ({ ...prev, phone: out }));
      return;
    }

    // Убираем ошибку при вводе
    if (errors[name]) {
      const err = validateField(name, val);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    const err = validateField(name, val);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Валидация всех полей
    const newErrors: { [key: string]: string } = {};
    let hasError = false;
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key as keyof typeof formData]);
      if (err) {
        newErrors[key] = err;
        hasError = true;
      }
    });

    if (hasError) {
      setErrors(newErrors);
      const firstError = Object.keys(newErrors)[0];
      const field = document.querySelector(
        `[name="${firstError}"]`,
      ) as HTMLElement;
      if (field) field.focus();
      return;
    }

    setIsLoading(true);
    const btn = document.getElementById("submitBtn") as HTMLButtonElement;
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Отправляем…";
    }

    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
      if (formRef.current) {
        formRef.current.style.display = "none";
      }
      const success = document.getElementById("formSuccess");
      if (success) {
        success.classList.add("is-visible");
        success.setAttribute("tabindex", "-1");
        (success as HTMLElement).focus();
      }
    }, 700);
  };

  return (
    <section className="section cta" id="signup" aria-labelledby="cta-title">
      <div className="glow glow--violet cta__glow-1" aria-hidden="true"></div>
      <div className="glow glow--cyan cta__glow-2" aria-hidden="true"></div>

      <div className="container">
        <div className="cta__card reveal">
          <div>
            <p className="eyebrow">Набор открыт</p>
            <h2 className="section__title cta__title" id="cta-title">
              Готовы стать <span className="grad-text">AI-Driven Analyst?</span>
            </h2>
            <p className="cta__text">
              Старт ближайшего потока — <strong>1 сентября</strong>. Набор
              ограничен: мы берём небольшую группу, чтобы каждый получил ревью
              кода и разбор итогового проекта. Оставьте заявку — пришлём
              подробную программу, условия и ссылку на вводный урок.
            </p>

            <ul className="cta__list">
              <li>3 модуля с практикой на реальных данных</li>
              <li>
                3 проекта в портфолио: парсер, корпоративный бот, автономный
                агент
              </li>
              <li>Ревью проектов и поддержка в закрытом чате</li>
              <li>Доступ к материалам и обновлениям стека</li>
            </ul>

            <p className="seats">
              <span className="seats__pulse" aria-hidden="true"></span>
              Осталось <strong>7 из 20</strong> мест в потоке
            </p>
          </div>

          <div>
            <form
              className="form"
              id="signupForm"
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form__grid">
                <div className="form__row">
                  <label className="form__label" htmlFor="name">
                    Имя
                  </label>
                  <input
                    className={`form__input ${errors.name ? "is-error" : ""}`}
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="given-name"
                    required
                    minLength={2}
                    placeholder="Как к вам обращаться"
                    aria-describedby="name-error"
                    aria-invalid={!!errors.name}
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <span
                    className="form__error"
                    id="name-error"
                    aria-live="polite"
                  >
                    {errors.name || ""}
                  </span>
                </div>

                <div className="form__row">
                  <label className="form__label" htmlFor="email">
                    Email
                  </label>
                  <input
                    className={`form__input ${errors.email ? "is-error" : ""}`}
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder="you@company.com"
                    aria-describedby="email-error"
                    aria-invalid={!!errors.email}
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <span
                    className="form__error"
                    id="email-error"
                    aria-live="polite"
                  >
                    {errors.email || ""}
                  </span>
                </div>
              </div>

              <div className="form__row">
                <label className="form__label" htmlFor="phone">
                  Телефон <span>— необязательно</span>
                </label>
                <input
                  className={`form__input ${errors.phone ? "is-error" : ""}`}
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+7 (___) ___-__-__"
                  aria-describedby="phone-error"
                  aria-invalid={!!errors.phone}
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <span
                  className="form__error"
                  id="phone-error"
                  aria-live="polite"
                >
                  {errors.phone || ""}
                </span>
              </div>

              <div className="form__row">
                <label className="form__check" htmlFor="consent">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    required
                    aria-describedby="consent-error"
                    checked={formData.consent}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <span>
                    Согласен с{" "}
                    <a href="#privacy">политикой конфиденциальности</a> и
                    обработкой персональных данных
                  </span>
                </label>
                <span
                  className="form__error"
                  id="consent-error"
                  aria-live="polite"
                >
                  {errors.consent || ""}
                </span>
              </div>

              <button
                className="btn btn--primary btn--block"
                type="submit"
                id="submitBtn"
              >
                Оставить заявку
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
              </button>

              <p className="form__hint">
                Никакого спама: только письмо с программой и датами старта.
              </p>
            </form>

            <div className="form-success" id="formSuccess">
              <span className="form-success__icon" aria-hidden="true">
                ✅
              </span>
              <h3 id="successTitle">
                {formData.name
                  ? `${formData.name}, заявка отправлена!`
                  : "Заявка отправлена!"}
              </h3>
              <p id="successText">
                Мы свяжемся с вами в течение рабочего дня: пришлём программу,
                даты старта и ссылку на вводный урок.
              </p>
            </div>
          </div>
        </div>

        <p className="slogan reveal">
          Не соревнуйтесь с AI —{" "}
          <span className="grad-text">управляйте им.</span>
        </p>
      </div>
    </section>
  );
}
