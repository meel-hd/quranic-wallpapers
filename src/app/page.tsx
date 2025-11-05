"use client"

import Navbar from "@/components/Navbar";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  
  function toggleTheme() {
    setIsDark(!isDark);
    if (document.body) {
      document.body.classList.toggle("dark");
    }
  };

  return (
    <div className="bg-zinc-50 font-sans dark:bg-black">
      <Navbar isDark={isDark} switchTheme={toggleTheme} />
      <main className="flex min-h-screen w-full">

      </main>
    </div>
  );
}
