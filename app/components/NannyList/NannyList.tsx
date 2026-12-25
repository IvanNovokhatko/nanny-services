import type { Nanny } from "~/types/nanny";
import NannyCard from "../NannyCard/NannyCard";

interface NannyListProps {
    nannies: Nanny[];
}

export default function NannyList({ nannies }: NannyListProps) {
    return (
        <>
            <ul className="flex flex-col gap-8 mb-16">
                {nannies.map((nanny) => <NannyCard key={nanny.name} nanny={nanny} />)}
            </ul>
        </>
    );
}