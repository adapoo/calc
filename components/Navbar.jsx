"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function fetchSession() {
      const response = await fetch("/api/me", { cache: "no-store" });
      if (!mounted) {
        return;
      }
      setIsLoggedIn(response.ok);
    }

    fetchSession();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <nav className="navbar">
      <ul>
        <li>
          <Link href="/">Hjem</Link>
        </li>
        <li>
          <Link href="/about">Om oss</Link>
        </li>
        <li>{isLoggedIn ? <Link href="/minside">Min side</Link> : <Link href="/login">Login</Link>}</li>
      </ul>
    </nav>
  );
}
