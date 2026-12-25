import type { Nanny } from "~/types/nanny";
import AppointmentForm from "../AppointmentForm/AppointmentForm";
import { Icon } from "../Icon/Icon";
import { useState } from "react";

interface NannyCardProps {
    nanny: Nanny;
}

export default function NannyCard({ nanny }: NannyCardProps) {
    const [expanded, setExpanded] = useState(false);
    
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
            <li className="flex gap-6 p-6 w-full max-w-[1184px] font-medium leading-[1.5] bg-bg-secondary rounded-3xl">
                <div className="relative flex justify-center items-center min-w-30 min-h-30 max-h-30 border-3 border-tomato/20 rounded-[30px]">
                    <img src={nanny.avatar_url} alt={nanny.name} width={96} height={96} className="rounded-[15px]" />
                    <div className="absolute top-[9px] right-[14px] w-[14px] h-[14px] border-3 border-bg-secondary bg-green rounded-full"></div>
                </div>

                <div className="w-full">
                    <div className="flex justify-between">
                        <div className="flex flex-col gap-4">
                            <p className="text-label">Nanny</p>
                            <h2 className="text-2xl/1">{nanny.name}</h2>
                        </div>

                        <div className="flex gap-4 items-center h-6">
                            <p className="flex items-center">
                                <Icon name="icon-location" className="mr-2 w-4 h-4 fill-current" />
                                {nanny.location}
                            </p>

                            <div className="w-[1px] h-4 bg-main/20"></div>

                            <p className="flex items-center">
                                <Icon name="icon-star" className="mr-2 w-4 h-4 text-star fill-current" />
                                Rating: {nanny.rating.toFixed(1)}
                            </p>

                            <div className="w-[1px] h-4 bg-main/20"></div>

                            <p>Price / 1 hour: <span className="text-green">{nanny.price_per_hour}$</span></p>

                            <button className="ml-8 hover:text-tomato focus:text-tomato transition-colors duration-250 ease-in-out">
                                <Icon name="icon-heart" className="w-[26px] h-[26px] fill-current" />
                            </button>
                        </div>
                    </div>

                    <ul className="flex flex-wrap gap-2 mt-6">
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl">
                            Age: <span className="text-main underline decoration-skip-ink-none">{calculateAge(nanny.birthday)}</span>
                        </li>
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl">
                            Experience: <span className="text-main">{nanny.experience}</span>
                        </li>
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl">
                            Kids Age: <span className="text-main">{nanny.kids_age}</span>
                        </li>
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl">
                            Characters: <span className="text-main">{nanny.characters.join(", ")}</span>
                        </li>
                        <li className="px-4 py-2 bg-bg-primary text-label rounded-3xl">
                            Education: <span className="text-main">{nanny.education}</span>
                        </li>
                    </ul>

                    <p className="mt-6 text-main/50 font-normal leading-[1.25]">{nanny.about}</p>

                    {!expanded && <button type="button" onClick={() => setExpanded(true)} className="mt-[14px] underline decoration-skip-ink-none">Read more</button>}

                    <div className={`grid transition-[grid-template-rows] duration-250 ease-out ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden">
                            <ul className="flex flex-col gap-[25px] mt-12">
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

                            {/* <button type="button" className="flex justify-center items-center mt-12 w-[215px] h-12 text-bg-secondary leading-[1.25] bg-tomato border border-transparent rounded-[30px] hover:bg-bg-secondary hover:text-tomato hover:border-tomato focus:bg-bg-secondary focus:text-tomato focus:border-tomato transition-colors duration-250 ease-in-out">Make an appointment</button> */}

                            <AppointmentForm nanny={nanny} />
                        </div>
                    </div>
                </div>
            </li>
        </>
    );
}