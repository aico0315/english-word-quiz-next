'use client';

import { useState, ReactNode } from "react";
import Header from "@/components/Header";
import Link from "next/link";

interface ThemeManagerProps{
  children: ReactNode;
}

export default function ThemeManager ({ children }:ThemeManagerProps){
  const [ isDark, setIsDark ] = useState(false);
  const handleToggleTheme = () => setIsDark((dark) => !dark);

  return (
    <div className={isDark ? "dark-theme" : undefined}>
      <Link href="/"></Link>
      <Header handleToggleTheme={ handleToggleTheme }/>
      <main>{ children }</main>
    </div>
  )
}