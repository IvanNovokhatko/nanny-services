import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import type { Route } from "../+types/home";
import { useAuth } from "~/components/AuthProvider/AuthProvider";
import Filters from "~/components/Filters/Filters";
import LoadMore from "~/components/LoadMore/LoadMore";
import NannyList from "~/components/NannyList/NannyList";
import { getFavoriteNannies } from "~/lib/api";
import type { Nanny } from "~/types/nanny";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Favorite Nannies" },
    { name: "description", content: "View and manage the nannies you have saved as favorites." },
  ];
}

export default function Favorites() {
  const { user, loading: authLoading, favoriteIds } = useAuth();
  const [nannies, setNannies] = useState<Nanny[]>([]);
  const [filter, setFilter] = useState<string | null>("a to z");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const perPage = 3;

  useEffect(() => {
    if (authLoading || !user) return;

    let ignore = false;
    setIsLoading(true);
    getFavoriteNannies(favoriteIds, perPage, filter, page).then((result) => {
      if (ignore) return;
      setNannies(result.items);
      setHasMore(result.hasMore);
      setIsLoading(false);
    });

    return () => {
      ignore = true;
    };
  }, [authLoading, user, favoriteIds, filter, page]);

  function handleFilterChange(value: React.SetStateAction<string | null>) {
    setPage(1);
    setFilter(value);
  }

  function handleLoadMore() {
    setPage((current) => current + 1);
  }

  if (authLoading) {
    return <p className="my-16 text-center font-medium text-lg/[1.33]">Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="mx-auto my-16 w-full max-w-[1184px] max-laptop:px-4">
      <Filters setFilter={handleFilterChange} />
      {isLoading && nannies.length === 0 ? (
        <p className="my-6 text-center font-medium text-lg/[1.33]">Loading...</p>
      ) : nannies.length === 0 ? (
        <p className="my-6 text-center font-medium text-lg/[1.33]">
          {favoriteIds.length === 0
            ? "You haven't added any nannies to your favorites yet."
            : "No favorite nannies match the selected filter."}
        </p>
      ) : (
        <NannyList nannies={nannies} />
      )}
      {hasMore && <LoadMore onLoadMore={handleLoadMore} isLoading={isLoading} />}
    </section>
  );
}