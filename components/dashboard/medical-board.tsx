"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DoctorHeader } from "@/components/dashboard/doctor-header";
import { MedicalCard } from "@/components/dashboard/medical-card";
import { Icon } from "@/components/ui/icon";
import type { MedicalBoardView, MedicalStatus } from "@/lib/medical-dashboard";

const statusLabels: { value: MedicalStatus; label: string }[] = [
  { value: "new", label: "جدید" },
  { value: "progress", label: "در حال بررسی" },
  { value: "ready", label: "آماده پیگیری" },
  { value: "cancelled", label: "لغو شده" },
];

export function MedicalBoard({ view }: { view: MedicalBoardView }) {
  const [search, setSearch] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState<MedicalStatus[]>(statusLabels.map(({ value }) => value));
  const [listView, setListView] = useState(false);
  const [sortOrder, setSortOrder] = useState<"recent" | "older">("recent");

  const visibleCards = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    const filtered = view.cards.filter((card) => {
      const matchesStatus = selectedStatuses.includes(card.status);
      const matchesSearch = !query || `${card.name} ${card.identifier} ${card.note}`.toLocaleLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
    return sortOrder === "older" ? filtered.toReversed() : filtered;
  }, [search, selectedStatuses, sortOrder, view.cards]);
  const actionHref = view.route === "/" || view.route === "/appointments" ? "/appointments" : view.route;

  function toggleStatus(status: MedicalStatus) {
    setSelectedStatuses((current) =>
      current.includes(status) ? current.filter((item) => item !== status) : [...current, status],
    );
  }

  return (
    <div className="medical-app">
      <header className="dashboard-header">
        <DoctorHeader route={view.route} search={search} onSearch={setSearch} />
        <div className="dashboard-hero">
          <div className="dashboard-title-row">
            <div>
              <p className="dashboard-kicker">پنل مدیریت مطب</p>
              <h1>{view.title}</h1>
              <p className="dashboard-subtitle">{view.subtitle}</p>
            </div>
            <Link className="hero-action" href={actionHref}>
              <Icon name={view.route === "/settings" ? "settings" : "plus"} size={15} />
              {view.actionLabel}
            </Link>
          </div>
          <div className="summary-grid">
            {view.stats.map((stat) => (
              <div className="summary-card" key={stat.label}>
                <div className="summary-card-top">
                  <span>{stat.label}</span>
                  <span className={`summary-icon summary-${stat.tone}`}><Icon name={stat.icon} size={14} /></span>
                </div>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="board-layout">
        <aside className="filter-rail">
          <div className="filter-heading"><Icon name="filter" size={15} /><strong>فیلترها</strong></div>
          <fieldset className="filter-group">
            <legend>وضعیت</legend>
            {statusLabels.map((status) => (
              <label className="filter-option" key={status.value}>
                <input
                  type="checkbox"
                  checked={selectedStatuses.includes(status.value)}
                  onChange={() => toggleStatus(status.value)}
                />
                <span className={`filter-check filter-check-${status.value}`} />
                <span>{status.label}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="filter-group">
            <legend>مرتب‌سازی</legend>
            <label className="filter-option">
              <input type="radio" name="board-sort" checked={sortOrder === "recent"} onChange={() => setSortOrder("recent")} />
              <span className="filter-radio" />
              <span>جدیدترین</span>
            </label>
            <label className="filter-option">
              <input type="radio" name="board-sort" checked={sortOrder === "older"} onChange={() => setSortOrder("older")} />
              <span className="filter-radio" />
              <span>قدیمی‌تر</span>
            </label>
          </fieldset>
          <label className="card-view-toggle">
            <span>نمای کارت</span>
            <input type="checkbox" checked={!listView} onChange={() => setListView((current) => !current)} />
            <span className="toggle-track"><span /></span>
          </label>
        </aside>

        <section className="board-results" aria-label={view.title}>
          {visibleCards.length ? (
            <div className={`medical-card-grid${listView ? " medical-card-list" : ""}${view.route === "/" && !listView ? " dashboard-card-grid" : ""}`}>
              {visibleCards.map((card, index) => <MedicalCard key={`${card.identifier}-${card.name}`} card={card} featured={view.route === "/" && index === 0 && !listView} />)}
            </div>
          ) : (
            <div className="empty-board"><Icon name="search" size={22} /><strong>موردی پیدا نشد</strong><span>فیلترها یا عبارت جستجو را تغییر دهید.</span></div>
          )}
        </section>
      </main>
    </div>
  );
}
