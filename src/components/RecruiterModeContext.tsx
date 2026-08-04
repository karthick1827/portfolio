"use client";

import { createContext, useContext, useState } from "react";

interface RecruiterModeState {
  recruiterMode: boolean;
  toggle: () => void;
}

const RecruiterModeContext = createContext<RecruiterModeState | null>(null);

export function RecruiterModeProvider({ children }: { children: React.ReactNode }) {
  const [recruiterMode, setRecruiterMode] = useState(false);
  return (
    <RecruiterModeContext.Provider
      value={{ recruiterMode, toggle: () => setRecruiterMode((v) => !v) }}
    >
      {children}
    </RecruiterModeContext.Provider>
  );
}

export function useRecruiterMode() {
  const ctx = useContext(RecruiterModeContext);
  if (!ctx) {
    throw new Error("useRecruiterMode must be used within RecruiterModeProvider");
  }
  return ctx;
}
