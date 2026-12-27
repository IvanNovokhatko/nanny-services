import type { Nanny } from "~/types/nanny";
import AppointmentForm from "../AppointmentForm/AppointmentForm";
import { Icon } from "../Icon/Icon";
import { useState } from "react";
import { useAuth } from "~/components/AuthProvider/AuthProvider";
import { toast } from "sonner";

interface NannyCardProps {
    nanny: Nanny;
}

export default function NannyCard({ nanny }: NannyCardProps) {
    const [expanded, setExpanded] = useState(false);
    const { user, favoriteIds, toggleFavorite } = useAuth();

    async function handleFavoriteToggle() {
        if (!user) {
            toast.error("Log in to add nannies to your favorites.");
            return;
        }
        if (!nanny.id) return;

        try {
            await toggleFavorite(nanny.id);
        } catch {
            toast.error("Unable to update favorites. Please try again.");
        }
    }
    
    function calculateAge(birthday: string): number {
        const birthDate = new Date(birthday);
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        return age;
    }
    
    return (
        <>
            <li className="flex gap-6 p-6 w-full max-w-[1184px] font-medium leading-[1.5] bg-bg-secondary rounded-3xl max-laptop:gap-5 max-laptop:p-5 max-tablet:gap-4 max-tablet:p-4 max-mobile:flex-col max-mobile:items-start max-mobile:gap-4 max-mobile:rounded-2xl">
                <div className="relative flex justify-center items-center min-w-30 min-h-30 max-h-30 border-3 border-tomato/20 rounded-[30px] max-mobile:min-w-24 max-mobile:min-h-24 max-mobile:max-h-24 max-mobile:rounded-[24px]">
                    <img src={nanny.avatar_url} alt={nanny.name} width={96} height={96} className="rounded-[15px] max-mobile:w-[76px] max-mobile:h-[76px] max-mobile:rounded-xl" />
                    <div className="absolute top-[9px] right-[14px] w-[14px] h-[14px] border-3 border-bg-secondary bg-green rounded-full"></div>
                </div>

                <div className="w-full min-w-0">
                    <div className="flex justify-between max-tablet:flex-col max-tablet:gap-4">
                        <div className="flex flex-col gap-4 max-mobile:gap-2">
                            <p className="text-label">Nanny</p>
                            <h2 className="text-2xl/1 max-mobile:text-xl">{nanny.name}</h2>
                        </div>

                        <div className="flex gap-4 items-center h-6 max-laptop:gap-3 max-tablet:flex-wrap max-tablet:justify-start max-tablet:gap-x-3 max-tablet:gap-y-2 max-tablet:h-auto max-mobile:text-sm">
                            <p className="flex items-center min-w-0">
                                <Icon name="icon-location" className="mr-2 w-4 h-4 fill-current" />
                                {nanny.location}
                            </p>

                            <div className="w-[1px] h-4 bg-main/20 max-tablet:hidden"></div>

                            <p className="flex items-center">
                                <Icon name="icon-star" className="mr-2 w-4 h-4 text-star fill-current" />
                                Rating: {nanny.rating.toFixed(1)}
                            </p>

                            <div className="w-[1px] h-4 bg-main/20 max-tablet:hidden"></div>

                            <p>Price / 1 hour: <span className="text-green">{nanny.price_per_hour}$</span></p>

                            <button type="button" onClick={handleFavoriteToggle} aria-label={favoriteIds.includes(nanny.id ?? "") ? "Remove from favorites" : "Add to favorites"} aria-pressed={favoriteIds.includes(nanny.id ?? "")} className={`ml-8 max-laptop:ml-2 max-tablet:ml-auto max-mobile:ml-auto transition-colors duration-250 ease-in-out ${favoriteIds.includes(nanny.id ?? "") ? "text-tomato" : "hover:text-tomato focus:text-tomato active:text-tomato"}`}>
                                <Icon name={favoriteIds.includes(nanny.id ?? "") ? "icon-heart-filled" : "icon-heart"} className="w-[26px] h-[26px]" />
                            </button>
                        </div>
                    </div>

                    <ul className="flex flex-wrap gap-2 mt-6 max-tablet:mt-5 max-mobile:mt-4 max-mobile:gap-1.5">
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl max-mobile:px-3 max-mobile:py-1.5 max-mobile:text-sm">
                            Age: <span className="text-main underline decoration-skip-ink-none">{calculateAge(nanny.birthday)}</span>
                        </li>
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl max-mobile:px-3 max-mobile:py-1.5 max-mobile:text-sm">
                            Experience: <span className="text-main">{nanny.experience}</span>
                        </li>
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl max-mobile:px-3 max-mobile:py-1.5 max-mobile:text-sm">
                            Kids Age: <span className="text-main">{nanny.kids_age}</span>
                        </li>
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl max-mobile:px-3 max-mobile:py-1.5 max-mobile:text-sm">
                            Characters: <span className="text-main">{nanny.characters.join(", ")}</span>
                        </li>
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl max-mobile:px-3 max-mobile:py-1.5 max-mobile:text-sm">
                            Education: <span className="text-main">{nanny.education}</span>
                        </li>
                    </ul>

                    <p className="mt-6 text-main/50 font-normal leading-[1.25] max-tablet:mt-5 max-mobile:mt-4 max-mobile:text-sm">{nanny.about}</p>

                    {!expanded && <button type="button" onClick={() => setExpanded(true)} className="mt-[14px] underline decoration-skip-ink-none max-mobile:text-sm hover:opacity-80 focus:opacity-80 active:opacity-80">Read more</button>}

                    <div className={`grid transition-[grid-template-rows] duration-250 ease-out ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden">
                            <ul className="flex flex-col gap-[25px] mt-12 max-tablet:mt-8 max-mobile:gap-5 max-mobile:mt-6">
                                {nanny.reviews.slice(0, 2).map((review) => <li key={review.reviewer} className="flex flex-col gap-4">
                                    <div className="flex gap-3 items-center">
                                        <div className="flex justify-center items-center w-11 h-11 rounded-full bg-tomato/20">
                                            <span className="text-xl/1 text-tomato">{review.reviewer.trim().charAt(0).toUpperCase()}</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <h3 className="leading-[1.25]">{review.reviewer}</h3>
                                            <p className="flex items-center">
                                                <Icon name="icon-star" className="mr-2 w-4 h-4 text-star fill-current" />
                                                Rating: {review.rating.toFixed(1)}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="text-main/50 font-normal leading-[1.25]">{review.comment}</p>
                                </li>)}
                            </ul>

                            <AppointmentForm nanny={nanny} />
                        </div>
                    </div>
                </div>
            </li>
        </>
    );
}