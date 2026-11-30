'use client';

import { useRouter } from "next/navigation";
import styles from "@/components/Header.module.css";

interface HeaderProps {
  handleToggleTheme: ()=> void;
}

export default function Header({ handleToggleTheme }: HeaderProps){
  const router = useRouter();
  const handleReturn = ()=> router.push('/');

  return (
    <header className={ styles.header }>
      <h1 onClick={ handleReturn }>STUDY</h1>
      <button onClick={ handleToggleTheme } className={ styles.themeToggle } aria-label="ダークモードに切り替え">
        <span className={ styles.knob }></span>
      </button>
    </header>
  )
}