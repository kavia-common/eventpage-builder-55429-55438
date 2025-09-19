import React, { useMemo } from "react";

/**
 * PUBLIC_INTERFACE
 * CSVLink component that generates a client-side CSV file and triggers download.
 * - data: 2D array of rows
 * - filename: suggested filename
 * - className: styling
 * - children: button contents
 */
export function CSVLink({ data, filename = "export.csv", className = "", children }) {
  const href = useMemo(() => {
    try {
      const csv = data.map(row => row.map(escapeCSV).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      return URL.createObjectURL(blob);
    } catch {
      return "#";
    }
  }, [data]);

  return (
    <a href={href} download={filename} className={className}>
      {children}
    </a>
  );
}

function escapeCSV(value) {
  if (value === null || value === undefined) return "";
  const s = String(value);
  const mustQuote = /[",\n]/.test(s);
  const escaped = s.replace(/"/g, '""');
  return mustQuote ? `"${escaped}"` : escaped;
}
