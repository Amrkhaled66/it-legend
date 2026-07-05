"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";

const formatLabel = (path: string) => {
  if (/^\d+$/.test(path)) {
    return "Course Details";
  }

  return path.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
};

export default function Breadcrumb() {
  const pathname = usePathname();

  const paths = pathname.split("/").filter(Boolean);

  return (
    <nav className="flex items-center text-xs sm:text-sm">
      <Link href="/" className="hover:underline">
        Home
      </Link>

      {paths.map((path, index) => {
        const href = "/" + paths.slice(0, index + 1).join("/");
        const isLast = index === paths.length - 1;

        return (
          <div key={href} className="flex items-center">
            <Icon icon="lucide:chevron-right" className="size-4" />

            {isLast ? (
              <span>{formatLabel(path)}</span>
            ) : (
              <Link href={href} className="hover:underline">
                {formatLabel(path)}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
