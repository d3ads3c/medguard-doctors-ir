"use client";

import { FormEvent, useState } from "react";
import { Icon } from "@/components/ui/icon";
import styles from "./auth.module.css";

const demoCredentials = {
  phone: "09123456789",
  password: "MedGuard123!",
};

export function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState(demoCredentials.phone);
  const [password, setPassword] = useState(demoCredentials.password);

  function normalizePhone(value: string) {
    return value
      .replace(/[۰-۹٠-٩]/g, (digit) =>
        String.fromCharCode(digit.charCodeAt(0) >= 0x6f0 ? digit.charCodeAt(0) - 0x6f0 + 48 : digit.charCodeAt(0) - 0x660 + 48),
      )
      .replace(/\D/g, "");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSuccess();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        <span>شماره موبایل</span>
        <span className={styles.inputWrap}>
          <Icon name="phone" size={18} />
          <input
            autoComplete="tel"
            dir="ltr"
            inputMode="tel"
            name="phone"
            onChange={(event) => setPhone(normalizePhone(event.target.value))}
            pattern="09[0-9]{9}"
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            required
            type="tel"
            value={phone}
          />
        </span>
        <small>شماره موبایل ثبت‌شده در حساب پزشک</small>
      </label>

      <label className={styles.field}>
        <span>رمز عبور</span>
        <span className={styles.inputWrap}>
          <Icon name="lock" size={18} />
          <input
            autoComplete="current-password"
            minLength={8}
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="رمز عبور خود را وارد کنید"
            required
            type={showPassword ? "text" : "password"}
            value={password}
          />
          <button
            aria-label={showPassword ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"}
            className={styles.passwordToggle}
            onClick={() => setShowPassword((visible) => !visible)}
            type="button"
          >
            <Icon name={showPassword ? "eye-off" : "eye"} size={17} />
          </button>
        </span>
      </label>

      <div className={styles.demoCredentials}>
        <div className={styles.demoCredentialsHeading}>
          <strong>حساب آزمایشی</strong>
          <span>اطلاعات ورود نمونه</span>
        </div>
        <div className={styles.demoCredentialValues}>
          <span>موبایل <bdi>{demoCredentials.phone}</bdi></span>
          <span>رمز <bdi>{demoCredentials.password}</bdi></span>
        </div>
        <button
          className={styles.demoFillButton}
          onClick={() => {
            setPhone(demoCredentials.phone);
            setPassword(demoCredentials.password);
          }}
          type="button"
        >
          پر کردن خودکار اطلاعات تست
        </button>
      </div>

      <div className={styles.formOptions}>
        <label className={styles.remember}>
          <input name="remember" type="checkbox" />
          <span>مرا به خاطر بسپار</span>
        </label>
        <a href="mailto:support@medguard.ir">بازیابی رمز عبور</a>
      </div>

      <button className={styles.submitButton} type="submit">
        ورود به حساب
        <Icon name="arrow-left" size={17} />
      </button>

      <div className={styles.formDivider}><span>یا</span></div>
      <p className={styles.registerPrompt}>
        هنوز حساب پزشک ندارید؟ <a href="mailto:support@medguard.ir">درخواست عضویت</a>
      </p>
    </form>
  );
}
