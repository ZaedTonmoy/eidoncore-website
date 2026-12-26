"use client";

import React from "react";

export interface UseCaseTable {
  title: string;
  description: string;
  head: string[];
  rows: string[][];
}

/* Same white cards and tables as the Alternatives pages. */
export default function UseCaseComparison({ tables, children }: { tables: UseCaseTable[]; children?: React.ReactNode }) {
  return (
    <section className="py-16 md:py-24 bg-[#F8FAFC] border-b border-[#E7E7EA]">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 space-y-10">
        {tables.map((table) => (
          <div key={table.title} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">{table.title}</h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">{table.description}</p>
            <div className="mt-6 overflow-x-auto" role="region" aria-label={table.title} tabIndex={0}>
              <table className="w-full min-w-[560px] text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                    {table.head.map((h) => (
                      <th key={h} scope="col" className="py-3 px-3 sm:px-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {table.rows.map((row) => (
                    <tr key={row[0]} className="hover:bg-[#F8FAFC]">
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="py-4 px-3 sm:px-4 font-bold text-[#0F172A]">
                            {cell}
                          </th>
                        ) : (
                          <td key={i} className="py-4 px-3 sm:px-4 text-[#4A4E57]">
                            {cell}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        {children}
      </div>
    </section>
  );
}
