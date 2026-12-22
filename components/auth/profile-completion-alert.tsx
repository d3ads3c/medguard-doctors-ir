import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/icon";
import styles from "./auth.module.css";

export function ProfileCompletionAlert({ onStart }: { onStart: () => void }) {
  const startButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    startButtonRef.current?.focus();
  }, []);

  return (
    <div className={styles.alertBackdrop}>
      <section
        aria-describedby="profile-alert-description"
        aria-labelledby="profile-alert-title"
        aria-modal="true"
        className={styles.alertDialog}
        role="alertdialog"
      >
        <span className={styles.alertIcon}><Icon name="id-card" size={27} /></span>
        <span className={styles.alertTag}>یک مرحله تا فعال‌سازی حساب</span>
        <h2 id="profile-alert-title">پروفایل پزشکی شما کامل نیست</h2>
        <p id="profile-alert-description">
          برای دسترسی به پنل پزشک، اطلاعات هویتی و تخصصی خود را تکمیل کنید و
          تصویر مدرک پزشکی‌تان را بارگذاری کنید.
        </p>
        <div className={styles.alertChecklist}>
          <span><Icon name="check" size={15} /> اطلاعات هویتی</span>
          <span><Icon name="check" size={15} /> تخصص و شماره نظام پزشکی</span>
          <span><Icon name="check" size={15} /> تصویر مدرک معتبر</span>
        </div>
        <button className={styles.submitButton} onClick={onStart} ref={startButtonRef} type="button">
          شروع تکمیل پروفایل
          <Icon name="arrow-left" size={17} />
        </button>
        <small className={styles.alertFootnote}>تکمیل فرم حدود ۳ دقیقه زمان می‌برد.</small>
      </section>
    </div>
  );
}
