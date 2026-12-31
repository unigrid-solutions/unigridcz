"use client";

import { useEffect } from "react";

// Oblast Zabezpečení byla z webu odstraněna. Stará adresa přesměruje na úvodní
// stránku. Původní obsah je v historii gitu (commit před odstraněním) a půjde
// vrátit revertem.
export default function Zabezpeceni() {
  useEffect(() => {
    window.location.replace("/");
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <meta name="robots" content="noindex" />
      <p className="text-neutral-600 text-center">
        Tato stránka už není dostupná.{" "}
        <a href="/" className="text-primary-600 underline">
          Přejít na úvodní stránku
        </a>
      </p>
    </main>
  );
}
