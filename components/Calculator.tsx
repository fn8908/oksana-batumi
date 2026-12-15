"use client";

import { useState } from "react";
import type { SectionLang } from "@/lib/sections";

// Калькуляторы на страницах услуг: рассрочка от застройщика (без процентов) и ипотека (аннуитет)
const T: Record<SectionLang, {
  titleR: string; titleI: string; price: string; down: string; months: string; years: string; rate: string;
  downSum: string; monthly: string; loan: string; interest: string; overpay: string; noteR: string; noteI: string; mo: string;
}> = {
  ru: {
    titleR: "Калькулятор рассрочки", titleI: "Ипотечный калькулятор", price: "Стоимость квартиры, $", down: "Первый взнос", months: "Срок, месяцев", years: "Срок, лет", rate: "Ставка, % годовых",
    downSum: "Первый взнос", monthly: "Платёж в месяц", loan: "Сумма кредита", interest: "Проценты за весь срок", overpay: "Переплата",
    noteR: "Расчёт примерный: срок, взнос и график у каждого застройщика свои.", noteI: "Расчёт примерный. Ставку и условия назначает банк; дополнительно оплачиваются оценка, страховка и комиссии.", mo: "мес.",
  },
  en: {
    titleR: "Installment calculator", titleI: "Mortgage calculator", price: "Apartment price, $", down: "Down payment", months: "Term, months", years: "Term, years", rate: "Interest rate, % per year",
    downSum: "Down payment", monthly: "Monthly payment", loan: "Loan amount", interest: "Total interest", overpay: "Overpayment",
    noteR: "An estimate: each developer sets its own term, down payment and schedule.", noteI: "An estimate. The bank sets the rate and terms; valuation, insurance and fees are paid separately.", mo: "mo.",
  },
  ka: {
    titleR: "განვადების კალკულატორი", titleI: "იპოთეკის კალკულატორი", price: "ბინის ფასი, $", down: "პირველი შენატანი", months: "ვადა, თვე", years: "ვადა, წელი", rate: "განაკვეთი, % წლიური",
    downSum: "პირველი შენატანი", monthly: "ყოველთვიური გადასახადი", loan: "სესხის თანხა", interest: "პროცენტი მთელ ვადაზე", overpay: "ზედმეტი გადახდა",
    noteR: "გათვლა სავარაუდოა: ვადა, შენატანი და გრაფიკი თითოეულ დეველოპერს თავისი აქვს.", noteI: "გათვლა სავარაუდოა. განაკვეთსა და პირობებს ბანკი ადგენს; შეფასება, დაზღვევა და საკომისიო ცალკე იხდება.", mo: "თვე",
  },
};

const money = (n: number) => Math.round(n).toLocaleString("ru-RU").replace(/ | /g, " ") + " $";
const field = { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 12, padding: "12px 14px", color: "#F5F0E8", width: "100%" };

export default function Calculator({ kind, lang }: { kind: "rassrochka" | "ipoteka"; lang: SectionLang }) {
  const t = T[lang];
  const mortgage = kind === "ipoteka";
  const [price, setPrice] = useState(80000);
  const [down, setDown] = useState(30);
  const [term, setTerm] = useState(mortgage ? 10 : 36);
  const [rate, setRate] = useState(9);

  const downSum = (price * down) / 100;
  const rest = price - downSum;
  const n = mortgage ? term * 12 : term;
  const r = rate / 1200;
  const monthly = !mortgage || r === 0 ? rest / n : (rest * r) / (1 - Math.pow(1 + r, -n));

  const select = (value: number, set: (v: number) => void, options: number[], suffix: string) => (
    <select value={value} onChange={(e) => set(Number(e.target.value))} style={field}>
      {options.map((o) => (
        <option key={o} value={o} style={{ color: "#0F1C2E" }}>
          {o}
          {suffix}
        </option>
      ))}
    </select>
  );
  const label = (text: string, control: React.ReactNode) => (
    <label className="block text-sm" style={{ color: "rgba(245,240,232,0.72)" }}>
      <span className="block mb-1.5">{text}</span>
      {control}
    </label>
  );
  const result = (text: string, value: string, big?: boolean) => (
    <div className="rounded-2xl p-4" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.25)" }}>
      <div className="text-xs mb-1" style={{ color: "rgba(245,240,232,0.72)" }}>
        {text}
      </div>
      <div className={`font-cormorant font-bold ${big ? "text-3xl" : "text-2xl"}`} style={{ color: "#C9A96E" }}>
        {value}
      </div>
    </div>
  );

  return (
    <section className="mb-10 p-5 sm:p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.13)" }}>
      <h2 className="font-cormorant font-semibold text-3xl mb-5" style={{ color: "#F5F0E8" }}>
        {mortgage ? t.titleI : t.titleR}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {label(t.price, <input type="number" min={10000} step={1000} value={price} onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))} style={field} />)}
        {label(t.down, select(down, setDown, mortgage ? [20, 30, 40, 50, 60, 70] : [0, 10, 20, 30, 40, 50], "%"))}
        {mortgage
          ? label(t.years, select(term, setTerm, [1, 2, 3, 5, 7, 10, 12, 15, 20], ""))
          : label(t.months, select(term, setTerm, [6, 12, 18, 24, 36, 48, 60], ""))}
        {mortgage && label(t.rate, <input type="number" min={0} max={30} step={0.1} value={rate} onChange={(e) => setRate(Math.max(0, Number(e.target.value)))} style={field} />)}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {result(t.downSum, money(downSum))}
        {result(t.monthly, money(monthly), true)}
        {mortgage ? result(t.loan, money(rest)) : result(t.overpay, "0 $")}
        {mortgage && result(t.interest, money(monthly * n - rest))}
      </div>
      <p className="text-xs mt-4" style={{ color: "rgba(245,240,232,0.5)" }}>
        {mortgage ? t.noteI : t.noteR}
      </p>
    </section>
  );
}
