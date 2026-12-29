"use client";

import { useState } from "react";
import { SectionLink } from "@/components/layout/section-link";
import { Arrow } from "@/components/crown/arrow";
import type { WorkbookTopic } from "@/lib/workbooks/types";
import { orderTotal, pounds, products, printPrices, topicQuantities, type Format } from "@/lib/workbooks/pricing";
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
        className="min-h-11 text-[15px] font-medium underline underline-offset-4">
        {all ? `Clear ${name}` : `Select all ${name === "all" ? list.length : name}`}
      </button>
    );
  }

  return (
    <section id="topics" aria-labelledby="topics-heading" className="grid items-start gap-10 border-t border-ink py-10 md:py-14 lg:grid-cols-[55%_40%] lg:justify-between lg:gap-0">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-3">
          <h2 id="topics-heading" className="text-[clamp(1.65rem,2.6vw,2.125rem)]">Choose your topics</h2>
          {selectionButton(topics, "all")}
        </div>
        <p className="mt-3">Choose a format, then tick the topics you need. You can change the format for each topic separately.</p>
        <fieldset disabled={locked} className="mt-4 min-w-0 border-y border-ink">
          <legend className="sr-only">Format for new selections</legend>
          {products.map(({ key, name, price, detail }) => (
            <label key={key} className="grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1 border-b border-line py-3 last:border-b-0">
              <input type="radio" name="format" value={key} checked={format === key}
                aria-labelledby={key + "-name"} aria-describedby={key + "-price " + key + "-detail"}
                onChange={() => setFormat(key)} className="size-5 text-ink focus:ring-ink" />
              <span id={key + "-name"} className="text-lg font-semibold">{name}</span>
              <span id={key + "-price"} className="font-display text-lg tabular-nums">{pounds(price)}</span>
              <span id={key + "-detail"} className="col-span-2 col-start-2 text-[15px] leading-normal text-ink-muted">{detail}</span>
            </label>
          ))}
        </fieldset>
        <div className="sticky top-0 z-10 flex min-h-14 flex-wrap items-center justify-between gap-x-3 border-b border-ink bg-cream lg:hidden">
          <span aria-live="polite">{choices.length} selected · {total}</span>
          <SectionLink href="#order" className="text-link">Review order <Arrow className="rotate-90" /></SectionLink>
        </div>
        {groups.map(({ subject, topics: list }) => (
          <div key={subject}>
            {groups.length > 1 && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-ink pb-2">
                <h3>{subject}</h3>
                {selectionButton(list, subject)}
              </div>
            )}
            <ul className="divide-y divide-line">
              {list.map((topic) => (
                <li key={topic.id} className={selected[topic.id] ? "bg-mist" : "hover:bg-mist/50"}>
                  <label className="flex cursor-pointer items-start gap-3 px-2 py-4 sm:gap-4">
                    <input type="checkbox" checked={!!selected[topic.id]} disabled={locked}
                      onChange={() => toggle([topic])} aria-labelledby={topic.id} aria-describedby={topic.id + "-covers"}
                      className="mt-1 size-5 shrink-0 scroll-mt-20 rounded-sm border-ink/50 text-ink focus:ring-ink" />
                    <span>
                      <span id={topic.id} className="block text-lg font-semibold">
                        <span className="mr-2 text-base font-normal tabular-nums">{topic.number}</span>{topic.name}
                        {topic.separateOnly && <span className="block text-[15px] font-medium">Separate science only</span>}
                      </span>
                      <span id={topic.id + "-covers"} className="mt-1 block leading-relaxed">{topic.covers}</span>
                    </span>
                  </label>
                  {selected[topic.id] && (
                    <div className="pb-4 pl-10 pr-3 sm:pl-11">
                      <select aria-label={`Format for ${topic.name}`} value={selected[topic.id]} disabled={locked}
                        className="min-h-11 w-full max-w-xs rounded-sm border-ink/30 bg-cream text-base focus:border-ink focus:ring-ink"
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
      <div id="order" className="min-w-0 space-y-4 border-t border-ink pt-6 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto lg:border-l lg:border-t-0 lg:border-line lg:pl-7 lg:pr-2 lg:pt-0 lg:pb-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h2 className="text-[clamp(1.65rem,2.6vw,2.125rem)]">Your order</h2>
          {choices.length > 0 && <span className="text-lg font-medium tabular-nums">{total}</span>}
        </div>
        <WorkbookOrderForm course={{ slug, choices, setLocked, clear: () => setSelected({}) }}>
          {choices.length > 0 ? (
            <div>
              <p className="text-[15px] text-ink-muted">{choices.length} selected{saving > 0 && ` · You save ${pounds(saving)} on print`}</p>
              <ul aria-label="Chosen topics" className="divide-y divide-line border-b border-line">
                {chosen.map((topic) => (
                  <li key={topic.id} className="flex items-center justify-between gap-3 py-2">
                    <div>
                      <strong className="font-medium">{groups.length > 1 && topic.subject + " "}{topic.number} {topic.name}</strong>
                      <p className="text-[15px] text-ink-muted">{products.find((product) => product.key === selected[topic.id])?.name}</p>
                    </div>
                    <button type="button" disabled={locked} aria-label={`Remove ${topic.name}`}
                      onClick={() => toggle([topic])} className="min-h-11 min-w-11 text-[15px] underline underline-offset-4">Remove</button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p><SectionLink href="#topics" className="text-link">Choose topics</SectionLink> to see your order here.</p>
          )}
        </WorkbookOrderForm>
      </div>
    </section>
  );
}
