import React, { forwardRef } from "react";

/** Atom: labeled input with a leading icon. No business logic — validation/state live in the parent form. */
export const AuthInput = forwardRef<
  HTMLInputElement,
  Readonly<{
    icon: React.ElementType;
    label: string;
    type?: string;
    placeholder: string;
    accent?: string;
    error?: string;
    maxLength?: number;
    children?: React.ReactNode;
  }> &
    React.InputHTMLAttributes<HTMLInputElement>
>(function AuthInput(
  { icon: Icon, label, type = "text", placeholder, accent = "#B91C1C", error, maxLength, children, ...inputProps },
  ref,
) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#6B7280" }}>
        {label}
      </label>
      <div className="relative">
        <Icon
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2"
          style={{ color: "#9CA3AF" }}
        />
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          maxLength={maxLength}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none transition-colors bg-white"
          style={{ "--tw-ring-color": accent } as React.CSSProperties}
          onFocus={(e) => (e.target.style.borderColor = accent + "66")}
          onBlur={(e) => (e.target.style.borderColor = error ? "#DC2626" : "#E5E7EB")}
          {...inputProps}
        />
        {children}
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
});
