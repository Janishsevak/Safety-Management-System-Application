"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SkeletonLoader } from "./Mainskleton";

export default function RouteLoader({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // route changed → show loader
    setLoading(true);

    // small delay to allow render
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300); // adjust if needed

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="relative h-full">
      {loading && (
        <div className="absolute inset-0 z-50 bg-white">
          <SkeletonLoader />
        </div>
      )}
      {children}
    </div>
  );
}
