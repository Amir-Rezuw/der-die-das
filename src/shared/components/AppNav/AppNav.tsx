"use client";

import Link from "next/link";
import { SparkleIcon } from "../icons/SparkleIcon";
import { useAppNavPresenter } from "./useAppNavPresenter";

export function AppNav() {
  const links = useAppNavPresenter();
  return (
    <nav className="app-nav">
      <div className="app-nav__inner">
        <Link className="app-nav__brand" href="/courses">
          <span className="app-nav__brand-icon">
            <SparkleIcon className="size-4" />
          </span>
          <span>der-die-das</span>
        </Link>
        <div className="app-nav__links">
          {links.map((link) => (
            <Link
              className={link.active ? "app-nav__link app-nav__link--active" : "app-nav__link"}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
