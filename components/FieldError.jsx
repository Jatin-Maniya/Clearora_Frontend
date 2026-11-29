"use client";

export default function FieldError({ message, className = "" }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      data-field-error="true"
      className={`mt-1.5 text-xs font-medium text-red-600 text-left ${className}`.trim()}
    >
      {message}
    </p>
  );
}
