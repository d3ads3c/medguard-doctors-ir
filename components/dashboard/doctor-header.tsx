"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";

const links = [
  { label: "داشبورد", href: "/dashboard" },
  { label: "بیماران", href: "/patients" },
  { label: "نوبت‌ها", href: "/appointments" },
  { label: "پرونده‌ها", href: "/records" },
  { label: "پیام‌ها", href: "/messages" },
];

export function DoctorHeader({
  route,
  search,
  onSearch,
}: {
  route: string;
  search: string;
  onSearch: (value: string) => void;
}) {
  function isActive(href: string) {
    return route === href || (href === "/dashboard" && route === "/");
  }

  return (
    <div className="doctor-header">
      <Link className="brand" href="/dashboard" aria-label="مدگارد، صفحه اصلی">
        <span className="brand-mark"><Icon name="heart" size={18} /></span>
        <span className="brand-name">مدگارد<span>.</span></span>
      </Link>
      <nav className="header-nav" aria-label="ناوبری اصلی">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`header-nav-link${isActive(link.href) ? " header-nav-active" : ""}`}
            aria-current={isActive(link.href) ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/settings"
          className={`header-nav-link header-settings-link${route === "/settings" ? " header-nav-active" : ""}`}
          aria-current={route === "/settings" ? "page" : undefined}
        >
          تنظیمات
        </Link>
      </nav>
      <div className="header-tools">
        <label className="header-search">
          <Icon name="search" size={15} />
          <input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            type="search"
            placeholder="جستجو"
            aria-label="جستجو در بیماران"
          />
        </label>
        <Link className="header-icon-button" href="/messages" aria-label="پیام‌ها"><Icon name="mail" size={16} /></Link>
        <button className="header-icon-button has-alert" type="button" aria-label="اعلان‌ها"><Icon name="bell" size={16} /></button>
        <Link className="header-doctor" href="/settings" aria-label="تنظیمات حساب پزشک">
          <Avatar name="دکتر نیما" size="small" tone="peach" />
        </Link>
      </div>
    </div>
  );
}
