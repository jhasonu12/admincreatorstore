"use client";
import React from "react";

export default function Skeleton({ className = "", height = 12 }) {
  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-800 rounded ${className}`}
      style={{ height }}
      aria-hidden
    />
  );
}
