import type { Route } from "../+types/home";
import Filters from "~/components/Filters/Filters";
import NannyList from "~/components/NannyList/NannyList";
import LoadMore from "~/components/LoadMore/LoadMore";
import { useState, useEffect } from "react";
import type { Nanny } from "~/types/nanny";
import { getNannies } from "~/lib/api";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Nannies" },
    { name: "description", content: "Browse and filter experienced nannies to find the right caregiver for your family." },
  ];
}

export default function Nannies() {
  const [nannies, setNannies] = useState<Nanny[]>([]);
  const [filter, setFilter] = useState<string | null>("a to z");
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  
  const PER_PAGE = 3;

  useEffect(() => {
    let ignore = false;

    setIsLoading(true);
    getNannies(PER_PAGE, filter, null).then((data) => {
      if (!ignore) {
        setNannies(data);
        setHasMore(data.length === PER_PAGE);
        setIsLoading(false);
      }
    });

    return () => { ignore = true; };
  }, [filter]);

  const handleLoadMore = async () => {
    setIsLoading(true);

    const lastNanny = nannies[nannies.length - 1] || null;
    const data = await getNannies(PER_PAGE, filter, lastNanny);

    setNannies((n) => [...n, ...data]);
    setHasMore(data.length === PER_PAGE);
    setIsLoading(false);
  };

  return (
    <>
      <section className="mx-auto my-16 w-full max-w-[1184px] max-laptop:px-4">
        <Filters setFilter={setFilter} />
        {nannies.length === 0 ? (
          <p className="my-6 text-center font-medium text-lg/[1.33]">
            {isLoading ? "Loading..." : "No nannies found"}
          </p>
        ) : (
          <NannyList nannies={nannies} />
        )}
        {hasMore && <LoadMore onLoadMore={handleLoadMore} isLoading={isLoading} />}
      </section>
    </>
  );
}