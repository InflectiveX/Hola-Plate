import React from "react";

/**
 * Atom: footer with branding, appears on every page.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto py-4 border-t border-gray-200 bg-white text-center text-xs text-gray-500">
      <div className="max-w-7xl mx-auto px-4">
        <p>
          Powered by{" "}
          <a
            href="https://inflectivex.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gray-700 hover:text-amber-600 transition-colors"
          >
            InflectiveX
          </a>
          {" "}© {currentYear}
        </p>
      </div>
    </footer>
  );
}
