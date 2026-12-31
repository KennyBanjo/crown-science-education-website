"use client";

import { useState } from "react";
import { SectionLink } from "@/components/layout/section-link";
import { Arrow } from "@/components/crown/arrow";
import type { WorkbookTopic } from "@/lib/workbooks/types";
import { orderTotal, pounds, products, printPrices, topicQuantities, type Format } from "@/lib/workbooks/pricing";
import { inputClass } from "./workbook-fields";
import { WorkbookOrderForm } from "./workbook-order-form";

type TopicGroup = { subject: string; topics: WorkbookTopic[] };

export function CourseOrder({ slug, groups }: { slug: string; groups: TopicGroup[] }) {
  const [selected, setSelected] = useState<Record<string, Format>>({});
  const [format, setFormat] = useState<Format>("units");
  const [locked, setLocked] = useState(false);
  const topics = groups.flatMap((group) => group.topics);
  const chosen = topics.filter((topic) => selected[topic.id]);
  const choices = chosen.map((topic) => ({
    topicId: topic.id, format: selected[topic.id],
  }));
  const counts = topicQuantities(choices);
  const total = pounds(orderTotal(counts)) + (counts.printed ? " + postage" : "");
  const saving = counts.printed * printPrices[1] - orderTotal({ lessons: 0, units: 0, printed: counts.printed });

  function toggle(list: WorkbookTopic[]) {
    const clear = list.every((topic) => selected[topic.id]);
    const next = { ...selected };
    for (const { id } of list) {
      if (clear) delete next[id];
      else next[id] ??= format;
    }
    setSelected(next);
  }

  function selectionButton(list: WorkbookTopic[], name: string) {
    const all = list.every((topic) => selected[topic.id]);
    return (
      <button type="button" disabled={locked} onClick={() => toggle(list)}
        className="text-link font-semibold text-ink">
        {all ? `Clear ${name}` : `Select all ${name === "all" ? list.length : name}`}
      </button>
    );
  }

  return (
    <section id="topics" aria-labelledby="topics-heading" className="page-container grid items-start justify-between gap-y-12 lg:grid-cols-[54%_41%]">
      <div className="min-w-0">
        <h2 id="topics-heading" className="home-heading">Choose your topics</h2>
        <p className="mt-4 text-lg leading-normal sm:text-xl">Choose a format, then tick the topics you need. You can change the format for each topic separately.</p>
        <fieldset disabled={locked} className="mt-7 min-w-0 border-y border-logo-teal">
          <legend className="sr-only">Format for new selections</legend>
          {products.map(({ key, name, price, detail }) => (
            <label key={key} className="format-option grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1 border-b border-logo-teal/60 px-2 py-5 last:border-b-0 sm:px-4 sm:gap-x-5">
              <input type="radio" name="format" value={key} checked={format === key}
                aria-labelledby={key + "-name"} aria-describedby={key + "-price " + key + "-detail"}
                onChange={() => setFormat(key)} className="size-6 border-2 border-ink text-ink focus:ring-ink" />
              <span id={key + "-name"} className="text-lg font-semibold sm:text-xl">{name}</span>
              <span id={key + "-price"} className="font-display text-xl tabular-nums sm:text-2xl">{pounds(price)}</span>
              <span id={key + "-detail"} className="col-span-2 col-start-2 leading-normal sm:text-lg">{detail}</span>
            </label>
          ))}
        </fieldset>
        <div className="sticky top-[var(--nav-height)] z-10 -mx-[5vw] flex min-h-14 items-center justify-between gap-x-3 bg-banner px-[5vw] py-1 font-semibold text-ink lg:hidden">
          <span aria-live="polite"><span key={total} className="panel-enter inline-block">{choices.length} selected · {total}</span></span>
          <SectionLink href="#order" className="text-link shrink-0 gap-1 font-semibold focus-visible:outline-ink">Review order <Arrow className="rotate-90" /></SectionLink>
        </div>
        <div className="mt-9 flex items-center justify-between gap-3 border-b border-logo-teal pb-2">
          <h3 className="sm:text-3xl">{topics.length} topics</h3>
          {selectionButton(topics, "all")}
        </div>
        {groups.map(({ subject, topics: list }) => (
          <div key={subject}>
            {groups.length > 1 && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-logo-teal pb-2">
                <h4 className="font-display text-2xl">{subject}</h4>
                {selectionButton(list, subject)}
              </div>
            )}
            <ul className="divide-y divide-logo-teal/60 border-b border-logo-teal">
              {list.map((topic) => (
                <li key={topic.id} className={`topic-row ${selected[topic.id] ? "bg-mist" : "hover:bg-mist/50"}`}>
                  <label className="flex cursor-pointer items-start gap-3 px-2 py-5 sm:gap-5 sm:px-4 sm:py-6">
                    <input type="checkbox" checked={!!selected[topic.id]} disabled={locked}
                      onChange={() => toggle([topic])} aria-labelledby={topic.id} aria-describedby={topic.id + "-covers"}
                      className="mt-0.5 size-6 shrink-0 scroll-mt-28 rounded border-2 border-ink text-ink focus:ring-ink" />
                    <span>
                      <span id={topic.id} className="block text-lg font-semibold sm:text-xl">
                        <span className="mr-3 tabular-nums text-ink">{topic.number}</span>{topic.name}
                        {topic.separateOnly && <span className="block text-[15px] font-medium">Separate science only</span>}
                      </span>
                      <span id={topic.id + "-covers"} className="mt-1.5 block leading-normal sm:text-lg">{topic.covers}</span>
                    </span>
                  </label>
                  {selected[topic.id] && (
                    <div className="panel-enter pb-6 pl-2 pr-3 min-[370px]:pl-11 sm:pl-[60px]">
                      <select aria-label={`Format for ${topic.name}`} value={selected[topic.id]} disabled={locked}
                        className={inputClass + " max-w-xs scroll-mt-28 pr-9"}
                        onChange={(event) => setSelected({ ...selected, [topic.id]: event.target.value as Format })}>
                        {products.map(({ key, option, price }) => (
                          <option key={key} value={key}>{option} · {pounds(price)}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <aside aria-labelledby="order-heading" className="min-w-0 space-y-5 bg-mist py-8 max-lg:-mx-[5vw] max-lg:px-[5vw] lg:sticky lg:top-[calc(var(--nav-height)+1.5rem)] lg:max-h-[calc(100dvh-var(--nav-height)-3rem)] lg:overflow-y-auto lg:px-6 xl:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h2 id="order-heading" className="text-[2rem] tracking-[-.02em] xl:text-[2.5rem]">Your order</h2>
          {choices.length > 0 && <span key={total} className="panel-enter text-lg font-medium tabular-nums">{total}</span>}
        </div>
        <WorkbookOrderForm course={{ slug, choices, setLocked, clear: () => setSelected({}) }}>
          {choices.length > 0 ? (
            <div>
              <p className="text-base font-semibold text-ink">{choices.length} selected{saving > 0 && ` · You save ${pounds(saving)} on print`}</p>
              <ul aria-label="Chosen topics" className="mt-2 divide-y divide-logo-teal/60 border-b border-logo-teal">
                {chosen.map((topic) => (
                  <li key={topic.id} className="flex items-center justify-between gap-3 py-2">
                    <div>
                      <strong className="font-medium">{groups.length > 1 && topic.subject + " "}{topic.number} {topic.name}</strong>
                      <p className="text-[15px] text-ink-muted">{products.find((product) => product.key === selected[topic.id])?.name}</p>
                    </div>
                    <button type="button" disabled={locked} aria-label={`Remove ${topic.name}`}
                      onClick={() => toggle([topic])} className="text-link text-ink">Remove</button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p><SectionLink href="#topics" className="text-link">Choose topics</SectionLink> to see your order here.</p>
          )}
        </WorkbookOrderForm>
      </aside>
    </section>
  );
}
