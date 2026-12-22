"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { LoginForm } from "@/components/auth/login-form";
import styles from "./auth.module.css";

export function LoginPage() {
  const router = useRouter();

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-label="ورود پزشک">
        <aside className={styles.intro}>
          <div className={styles.brand}>
            <span className={styles.brandIcon}>
              <Icon name="heart" size={23} />
            </span>
            <span>مدگارد<span className={styles.brandDot}>.</span></span>
          </div>

          <div className={styles.introCopy}>
            <span className={styles.eyebrow}>فضای امن مراقبت</span>
            <h1>مراقبت بهتر،<br />از یک ارتباط نزدیک‌تر شروع می‌شود.</h1>
            <p>
              ابزارهای موردنیاز مطب شما، برای ساختن تجربه‌ای ساده‌تر و انسانی‌تر
              برای پزشک و بیمار.
            </p>
          </div>

          <div className={styles.trustNote}>
            <span className={styles.trustIcon}><Icon name="shield" size={18} /></span>
            <span>
              <strong>حریم خصوصی در اولویت</strong>
              <small>اطلاعات حرفه‌ای پزشکان با دقت نگهداری می‌شود.</small>
            </span>
          </div>
          <span className={styles.orbit} aria-hidden="true" />
          <span className={styles.orbitSmall} aria-hidden="true" />
        </aside>

        <div className={styles.formPanel}>
          <div className={styles.formTopline}>
            <span>پنل اختصاصی پزشکان</span>
            <span className={styles.onlineDot} />
          </div>
          <div className={styles.formHeading}>
            <span className={styles.formIcon}><Icon name="stethoscope" size={22} /></span>
            <h2>خوش آمدید</h2>
            <p>برای ورود به حساب کاربری خود، اطلاعاتتان را وارد کنید.</p>
          </div>
          <LoginForm onSuccess={() => router.push("/dashboard?completeProfile=1")} />
          <p className={styles.demoNote}>
            نسخه نمایشی: ورود به سرویس احراز هویت متصل نیست.
          </p>
        </div>
      </section>
    </main>
  );
}
