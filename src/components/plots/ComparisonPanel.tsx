"use client";

import React, { useState } from "react";
import { Home, MapPin, Sliders, User } from "lucide-react";
import { plotComparisonRows, plotOptions } from "@/data/site-content";

export function ComparisonPanel() {
  const [activeMobileTab, setActiveMobileTab] = useState<string>("1500-sq-ft");

  const activePlot =
    plotOptions.find((p) => p.id === activeMobileTab) ?? plotOptions[1];

  return (
    <div className="w-full">
      {/* Desktop Table View */}
      <div className="hidden overflow-hidden rounded-2xl border border-mist-grey/70 bg-white shadow-md md:block">
        <table
          className="w-full border-collapse text-left text-sm"
          aria-label="Plot option comparison table"
        >
          <thead>
            <tr className="border-b border-mist-grey bg-[#FAF8F5]">
              <th scope="col" className="p-4 font-semibold text-primary-navy">
                Features
              </th>
              <th
                scope="col"
                className="p-4 text-center font-semibold text-primary-navy"
              >
                <div className="text-lg font-heading font-semibold">
                  1000 sq.ft
                </div>
                <div className="text-xs font-normal text-charcoal/70">
                  Residential Plot
                </div>
              </th>
              <th
                scope="col"
                className="bg-[#FAF5EA] p-4 text-center font-semibold text-primary-navy border-x-2 border-accent-gold/80"
              >
                <div className="inline-flex items-center gap-1.5 text-accent-gold font-bold text-xs uppercase tracking-wider">
                  <span>★ RECOMMENDED</span>
                </div>
                <div className="text-xl font-heading font-bold text-primary-navy">
                  1500 sq.ft
                </div>
                <div className="text-xs font-normal text-charcoal/70">
                  Balanced Family Plot
                </div>
              </th>
              <th
                scope="col"
                className="p-4 text-center font-semibold text-primary-navy"
              >
                <div className="text-lg font-heading font-semibold">
                  1800 sq.ft
                </div>
                <div className="text-xs font-normal text-charcoal/70">
                  Spacious Residential Plot
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mist-grey/50">
            {plotComparisonRows.map((row, idx) => {
              const rowIcons = [User, Home, Sliders, MapPin];
              const RowIcon = rowIcons[idx % rowIcons.length];

              return (
                <tr
                  key={row.feature}
                  className="hover:bg-[#FAF8F5]/60 transition-colors"
                >
                  <th
                    scope="row"
                    className="p-4 font-medium text-primary-navy flex items-center gap-2.5"
                  >
                    <RowIcon
                      className="size-4 text-accent-gold"
                      aria-hidden="true"
                    />
                    <span>{row.feature}</span>
                  </th>
                  <td className="p-4 text-center text-charcoal">
                    {row.compact1000}
                  </td>
                  <td className="bg-[#FAF5EA]/60 p-4 text-center font-semibold text-primary-navy border-x-2 border-accent-gold/40">
                    {row.balanced1500}
                  </td>
                  <td className="p-4 text-center text-charcoal">
                    {row.spacious1800}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Interactive Tabbed View */}
      <div className="block md:hidden">
        {/* Tab Buttons */}
        <div className="flex rounded-xl bg-[#FAF8F5] p-1.5 border border-mist-grey/60 mb-4" role="tablist">
          {plotOptions.map((plot) => {
            const isActive = plot.id === activeMobileTab;

            return (
              <button
                key={plot.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`comparison-panel-${plot.id}`}
                onClick={() => setActiveMobileTab(plot.id)}
                className={`flex-1 rounded-lg py-2.5 text-xs font-bold transition-all min-h-[44px] ${
                  isActive
                    ? "bg-primary-navy text-white shadow-xs"
                    : "text-charcoal/70 hover:text-primary-navy"
                }`}
              >
                {plot.size}
              </button>
            );
          })}
        </div>

        {/* Tab Content Card */}
        <article
          id={`comparison-panel-${activePlot.id}`}
          role="tabpanel"
          className="rounded-2xl border-2 border-accent-gold bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-mist-grey/60 pb-3">
            <div>
              <h3 className="font-heading text-2xl font-bold text-primary-navy">
                {activePlot.size}
              </h3>
              <p className="text-xs font-medium text-charcoal/70">
                {activePlot.title}
              </p>
            </div>
            {activePlot.featured && (
              <span className="rounded-full bg-accent-gold px-2.5 py-0.5 text-[0.65rem] font-bold text-white uppercase tracking-wider">
                RECOMMENDED
              </span>
            )}
          </div>

          <dl className="mt-4 divide-y divide-mist-grey/40 text-xs">
            {plotComparisonRows.map((row, idx) => {
              const rowIcons = [User, Home, Sliders, MapPin];
              const RowIcon = rowIcons[idx % rowIcons.length];

              let val: string = row.compact1000;
              if (activePlot.id === "1500-sq-ft") val = row.balanced1500;
              if (activePlot.id === "1800-sq-ft") val = row.spacious1800;

              return (
                <div key={row.feature} className="flex justify-between py-3">
                  <dt className="flex items-center gap-2 font-medium text-charcoal/70">
                    <RowIcon className="size-3.5 text-accent-gold" aria-hidden="true" />
                    <span>{row.feature}</span>
                  </dt>
                  <dd className="font-semibold text-primary-navy">{val}</dd>
                </div>
              );
            })}
          </dl>
        </article>
      </div>
    </div>
  );
}
