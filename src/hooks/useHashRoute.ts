import { useEffect, useState, useCallback } from "react";

function readHash(): string {
  const h = window.location.hash.replace(/^#\/?/, "");
  return h || "welcome";
}

export function useHashRoute() {
  const [route, setRoute] = useState<string>(readHash());

  useEffect(() => {
    const onHashChange = () => setRoute(readHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((id: string) => {
    window.location.hash = `/${id}`;
    setRoute(id);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return { route, navigate };
}
