"use client";

import Image from "next/image";
import { DragEvent, useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import styles from "./file-upload.module.css";

const maximumBytes = 10 * 1024 * 1024;
const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
const allowedExtensions = /\.(jpe?g|png|webp)$/i;

export function FileUpload({
  file,
  onChange,
  error,
}: {
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const visibleError = validationError ?? error;

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  function updatePreview(nextFile: File | null) {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    const nextUrl = nextFile ? URL.createObjectURL(nextFile) : null;
    previewUrlRef.current = nextUrl;
    setPreviewUrl(nextUrl);
  }

  function acceptFile(candidate: File | undefined) {
    if (!candidate) return;
    const typeIsAllowed = allowedTypes.includes(candidate.type) || allowedExtensions.test(candidate.name);

    if (!typeIsAllowed) {
      setValidationError("فقط تصویر JPG، PNG یا WEBP قابل بارگذاری است.");
      return;
    }
    if (candidate.size > maximumBytes) {
      setValidationError("حجم تصویر باید کمتر از ۱۰ مگابایت باشد.");
      return;
    }

    setValidationError(null);
    updatePreview(candidate);
    onChange(candidate);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    acceptFile(event.dataTransfer.files[0]);
  }

  function removeFile() {
    updatePreview(null);
    onChange(null);
    setValidationError(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className={styles.root}>
      <div
        className={`${styles.dropzone} ${isDragging ? styles.dragging : ""} ${visibleError ? styles.invalid : ""}`}
        onDragEnter={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setIsDragging(false);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          accept="image/jpeg,image/png,image/webp"
          aria-describedby={visibleError ? `${inputId}-error` : `${inputId}-hint`}
          aria-label="تصویر مدرک پزشکی"
          className={styles.input}
          id={inputId}
          onChange={(event) => {
            acceptFile(event.currentTarget.files?.[0]);
            event.currentTarget.value = "";
          }}
          tabIndex={-1}
          type="file"
        />

        {file && previewUrl ? (
          <div className={styles.selectedFile}>
            <Image
              alt="پیش‌نمایش مدرک بارگذاری‌شده"
              className={styles.preview}
              height={72}
              src={previewUrl}
              unoptimized
              width={72}
            />
            <span className={styles.fileInfo}>
              <strong>{file.name}</strong>
              <small>{(file.size / (1024 * 1024)).toFixed(1)} مگابایت · آماده بارگذاری</small>
            </span>
            <button
              aria-label="حذف تصویر مدرک"
              className={styles.removeButton}
              onClick={removeFile}
              type="button"
            >
              <Icon name="trash" size={17} />
            </button>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <span className={styles.uploadIcon}><Icon name="upload" size={22} /></span>
            <strong>تصویر مدرک پزشکی را انتخاب کنید</strong>
            <span>فایل را اینجا رها کنید یا برای انتخاب کلیک کنید</span>
            <small>JPG، PNG یا WEBP · حداکثر ۱۰ مگابایت</small>
            <button
              className={styles.chooseButton}
              onClick={() => inputRef.current?.click()}
              type="button"
            >
              انتخاب تصویر
            </button>
          </div>
        )}
      </div>

      <span className={styles.srOnly} id={`${inputId}-hint`}>
        فایل تصویری JPG، PNG یا WEBP تا حداکثر ۱۰ مگابایت انتخاب کنید.
      </span>
      {visibleError && (
        <p className={styles.error} id={`${inputId}-error`} role="alert">
          {visibleError}
        </p>
      )}
    </div>
  );
}
