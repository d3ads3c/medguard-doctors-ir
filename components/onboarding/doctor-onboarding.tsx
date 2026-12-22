"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { FileUpload } from "@/components/ui/file-upload";
import styles from "./onboarding.module.css";

type ProfileValues = {
  fullName: string;
  nationalId: string;
  phone: string;
  specialty: string;
  medicalCouncilNumber: string;
  degree: string;
  experience: string;
  city: string;
};

const initialValues: ProfileValues = {
  fullName: "",
  nationalId: "",
  phone: "",
  specialty: "",
  medicalCouncilNumber: "",
  degree: "",
  experience: "",
  city: "",
};

const steps = [
  { title: "اطلاعات هویتی", note: "مشخصات فردی" },
  { title: "اطلاعات حرفه‌ای", note: "تخصص و نظام پزشکی" },
  { title: "مدارک", note: "تصویر گواهی" },
  { title: "بازبینی", note: "تأیید اطلاعات" },
];

const specialties = [
  "پزشک عمومی",
  "قلب و عروق",
  "پوست و مو",
  "زنان و زایمان",
  "اطفال",
  "ارتوپدی",
  "چشم‌پزشکی",
  "روان‌پزشکی",
  "داخلی",
  "گوش، حلق و بینی",
  "سایر تخصص‌ها",
];

function toEnglishDigits(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, (digit) =>
    String.fromCharCode(digit.charCodeAt(0) >= 0x6f0 ? digit.charCodeAt(0) - 0x6f0 + 48 : digit.charCodeAt(0) - 0x660 + 48),
  );
}

function TextField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  inputMode,
  pattern,
  maxLength,
  dir,
  hint,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: "text" | "tel";
  inputMode?: "text" | "numeric" | "tel";
  pattern?: string;
  maxLength?: number;
  dir?: "rtl" | "ltr";
  hint?: string;
}) {
  const inputId = `profile-${name}`;
  return (
    <label className={styles.field} htmlFor={inputId}>
      <span>{label} <b>*</b></span>
      <input
        autoComplete={name === "fullName" ? "name" : name === "phone" ? "tel" : "off"}
        dir={dir}
        id={inputId}
        inputMode={inputMode}
        maxLength={maxLength}
        name={name}
        onChange={(event) => {
          const nextValue = inputMode === "numeric" || inputMode === "tel"
            ? toEnglishDigits(event.target.value).replace(/\D/g, "")
            : event.target.value;
          onChange(nextValue);
        }}
        pattern={pattern}
        placeholder={placeholder}
        required
        type={type}
        value={value}
      />
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function DoctorOnboarding() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const [values, setValues] = useState(initialValues);
  const [certificate, setCertificate] = useState<File | null>(null);
  const [certificateError, setCertificateError] = useState<string | undefined>();
  const [accepted, setAccepted] = useState(false);
  const [completed, setCompleted] = useState(false);

  function updateValue<Key extends keyof ProfileValues>(key: Key, value: ProfileValues[Key]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeStep === 2 && !certificate) {
      setCertificateError("برای ادامه، تصویر مدرک پزشکی را بارگذاری کنید.");
      return;
    }
    if (activeStep < steps.length - 1) {
      setActiveStep((step) => step + 1);
      return;
    }
    setCompleted(true);
  }

  if (completed) {
    return (
      <main className={styles.page} dir="rtl">
        <section className={`${styles.card} ${styles.completionCard}`}>
          <span className={styles.completionIcon}><Icon name="check-circle" size={34} /></span>
          <span className={styles.stepEyebrow}>تکمیل فرم</span>
          <h1>فرم پروفایل شما تکمیل شد</h1>
          <p>
            این نسخه نمایشی است و اطلاعات شما به سرور ارسال یا ذخیره نشده است.
            پس از اتصال سرویس، مدارک برای بررسی ارسال می‌شوند.
          </p>
          <button className={styles.primaryButton} onClick={() => router.push("/dashboard")} type="button">
            ورود به داشبورد نمونه
            <Icon name="arrow-left" size={17} />
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page} dir="rtl">
      <section className={styles.card} aria-labelledby="onboarding-title">
        <div className={styles.brandRow}>
          <span className={styles.brandMark}><Icon name="heart" size={20} /></span>
          <strong>مدگارد<span>.</span></strong>
          <span className={styles.secureLabel}><Icon name="shield" size={15} /> پروفایل پزشک</span>
        </div>

        <div className={styles.heading}>
          <span className={styles.stepEyebrow}>تکمیل حساب کاربری</span>
          <h1 id="onboarding-title">پروفایل پزشکی خود را بسازید</h1>
          <p>اطلاعات شما برای بررسی هویت و تخصص پزشکی دریافت می‌شود.</p>
        </div>

        <div
          aria-label={`مرحله ${activeStep + 1} از ${steps.length}`}
          aria-valuemax={steps.length}
          aria-valuemin={1}
          aria-valuenow={activeStep + 1}
          className={styles.progress}
          role="progressbar"
        >
          <span style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }} />
        </div>

        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li
              aria-current={activeStep === index ? "step" : undefined}
              className={`${styles.step} ${index < activeStep ? styles.stepComplete : ""} ${activeStep === index ? styles.stepCurrent : ""}`}
              key={step.title}
            >
              <span className={styles.stepNumber}>
                {index < activeStep ? <Icon name="check" size={14} /> : index + 1}
              </span>
              <span className={styles.stepCopy}>
                <strong>{step.title}</strong>
                <small>{step.note}</small>
              </span>
            </li>
          ))}
        </ol>

        <form className={styles.form} onSubmit={handleSubmit}>
          {activeStep === 0 && (
            <section className={styles.stepPanel} aria-labelledby="identity-title">
              <div className={styles.sectionHeading}>
                <span className={styles.sectionIcon}><Icon name="user" size={19} /></span>
                <span>
                  <h2 id="identity-title">اطلاعات هویتی</h2>
                  <small>مشخصات خود را مطابق مدارک هویتی وارد کنید.</small>
                </span>
              </div>
              <div className={styles.fields}>
                <TextField
                  label="نام و نام خانوادگی"
                  name="fullName"
                  onChange={(value) => updateValue("fullName", value)}
                  placeholder="مثال: دکتر نیما رضایی"
                  value={values.fullName}
                />
                <TextField
                  dir="ltr"
                  hint="کد ملی باید ۱۰ رقم باشد."
                  inputMode="numeric"
                  label="کد ملی"
                  maxLength={10}
                  name="nationalId"
                  onChange={(value) => updateValue("nationalId", value)}
                  pattern="[0-9]{10}"
                  placeholder="۰۰۰۰۰۰۰۰۰۰"
                  value={values.nationalId}
                />
                <TextField
                  dir="ltr"
                  hint="شماره موبایل را با ۰۹ وارد کنید."
                  inputMode="tel"
                  label="شماره موبایل"
                  maxLength={11}
                  name="phone"
                  onChange={(value) => updateValue("phone", value)}
                  pattern="09[0-9]{9}"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  type="tel"
                  value={values.phone}
                />
              </div>
            </section>
          )}

          {activeStep === 1 && (
            <section className={styles.stepPanel} aria-labelledby="professional-title">
              <div className={styles.sectionHeading}>
                <span className={styles.sectionIcon}><Icon name="stethoscope" size={19} /></span>
                <span>
                  <h2 id="professional-title">اطلاعات حرفه‌ای</h2>
                  <small>تخصص و مشخصات عضویت نظام پزشکی را وارد کنید.</small>
                </span>
              </div>
              <div className={styles.fields}>
                <label className={styles.field} htmlFor="profile-specialty">
                  <span>تخصص پزشکی <b>*</b></span>
                  <select
                    id="profile-specialty"
                    onChange={(event) => updateValue("specialty", event.target.value)}
                    required
                    value={values.specialty}
                  >
                    <option value="">تخصص خود را انتخاب کنید</option>
                    {specialties.map((specialty) => <option key={specialty} value={specialty}>{specialty}</option>)}
                  </select>
                </label>
                <TextField
                  dir="ltr"
                  hint="شماره درج‌شده روی کارت نظام پزشکی."
                  inputMode="numeric"
                  label="شماره نظام پزشکی"
                  maxLength={10}
                  name="medicalCouncilNumber"
                  onChange={(value) => updateValue("medicalCouncilNumber", value)}
                  pattern="[0-9]{6,10}"
                  placeholder="مثال: ۱۲۳۴۵۶"
                  value={values.medicalCouncilNumber}
                />
                <label className={styles.field} htmlFor="profile-degree">
                  <span>مدرک تحصیلی <b>*</b></span>
                  <select
                    id="profile-degree"
                    onChange={(event) => updateValue("degree", event.target.value)}
                    required
                    value={values.degree}
                  >
                    <option value="">مدرک تحصیلی را انتخاب کنید</option>
                    <option value="عمومی">پزشکی عمومی</option>
                    <option value="تخصص">تخصص</option>
                    <option value="فوق تخصص">فوق تخصص</option>
                    <option value="فلوشیپ">فلوشیپ</option>
                  </select>
                </label>
                <label className={styles.field} htmlFor="profile-experience">
                  <span>سابقه فعالیت</span>
                  <select
                    id="profile-experience"
                    onChange={(event) => updateValue("experience", event.target.value)}
                    value={values.experience}
                  >
                    <option value="">انتخاب کنید</option>
                    <option value="کمتر از ۵ سال">کمتر از ۵ سال</option>
                    <option value="۵ تا ۱۰ سال">۵ تا ۱۰ سال</option>
                    <option value="۱۰ تا ۲۰ سال">۱۰ تا ۲۰ سال</option>
                    <option value="بیش از ۲۰ سال">بیش از ۲۰ سال</option>
                  </select>
                </label>
                <label className={styles.field} htmlFor="profile-city">
                  <span>شهر محل فعالیت</span>
                  <input
                    id="profile-city"
                    onChange={(event) => updateValue("city", event.target.value)}
                    placeholder="مثال: تهران"
                    value={values.city}
                  />
                </label>
              </div>
            </section>
          )}

          {activeStep === 2 && (
            <section className={styles.stepPanel} aria-labelledby="certificate-title">
              <div className={styles.sectionHeading}>
                <span className={styles.sectionIcon}><Icon name="award" size={19} /></span>
                <span>
                  <h2 id="certificate-title">بارگذاری مدرک پزشکی</h2>
                  <small>تصویر واضح مدرک یا گواهی تخصصی خود را بارگذاری کنید.</small>
                </span>
              </div>
              <div className={styles.uploadSection}>
                <label className={styles.uploadLabel}>تصویر مدرک معتبر <b>*</b></label>
                <FileUpload
                  error={certificateError}
                  file={certificate}
                  onChange={(file) => {
                    setCertificate(file);
                    setCertificateError(undefined);
                  }}
                />
                <div className={styles.uploadPrivacy}>
                  <Icon name="lock" size={15} />
                  <span>فقط مدارکی را بارگذاری کنید که برای بررسی صلاحیت پزشکی لازم هستند.</span>
                </div>
              </div>
            </section>
          )}

          {activeStep === 3 && (
            <section className={styles.stepPanel} aria-labelledby="review-title">
              <div className={styles.sectionHeading}>
                <span className={styles.sectionIcon}><Icon name="check-circle" size={19} /></span>
                <span>
                  <h2 id="review-title">بازبینی اطلاعات</h2>
                  <small>پیش از پایان، از درستی اطلاعات واردشده مطمئن شوید.</small>
                </span>
              </div>
              <dl className={styles.reviewList}>
                <div><dt>نام و نام خانوادگی</dt><dd>{values.fullName}</dd></div>
                <div><dt>کد ملی</dt><dd dir="ltr">{values.nationalId}</dd></div>
                <div><dt>شماره موبایل</dt><dd dir="ltr">{values.phone}</dd></div>
                <div><dt>تخصص</dt><dd>{values.specialty}</dd></div>
                <div><dt>شماره نظام پزشکی</dt><dd dir="ltr">{values.medicalCouncilNumber}</dd></div>
                <div><dt>مدرک تحصیلی</dt><dd>{values.degree}</dd></div>
                {values.city && <div><dt>شهر محل فعالیت</dt><dd>{values.city}</dd></div>}
                <div className={styles.reviewFile}>
                  <dt>مدرک بارگذاری‌شده</dt>
                  <dd><Icon name="file" size={16} />{certificate?.name}</dd>
                </div>
              </dl>
              <label className={styles.consent}>
                <input
                  checked={accepted}
                  onChange={(event) => setAccepted(event.target.checked)}
                  required
                  type="checkbox"
                />
                <span>تأیید می‌کنم اطلاعات واردشده صحیح و متعلق به خودم است.</span>
              </label>
            </section>
          )}

          <div className={styles.formActions}>
            {activeStep > 0 ? (
              <button
                className={styles.backButton}
                onClick={() => setActiveStep((step) => step - 1)}
                type="button"
              >
                <Icon name="arrow-right" size={16} />
                مرحله قبل
              </button>
            ) : (
              <span className={styles.stepCount}>مرحله {activeStep + 1} از {steps.length}</span>
            )}
            <button className={styles.primaryButton} type="submit">
              {activeStep === steps.length - 1 ? "تأیید و پایان" : "ادامه"}
              <Icon name="arrow-left" size={16} />
            </button>
          </div>
          <p className={styles.formFootnote}>
            <Icon name="lock" size={13} />
            اطلاعات این نسخه نمایشی در سرور ذخیره نمی‌شود.
          </p>
        </form>
      </section>
    </main>
  );
}
