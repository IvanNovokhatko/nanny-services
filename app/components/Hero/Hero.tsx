import { Link } from "react-router";
import { Icon } from "../Icon/Icon";

export default function Hero() {
    return (
        <>
            <section className="flex w-full h-full">
                <div className="flex flex-col justify-center pt-22 pl-[96px] w-[50%] max-laptop:w-full h-full text-bg-secondary font-normal max-laptop:items-center max-laptop:p-4 max-laptop:pt-22">
                    <h1 className="mb-7 max-w-[517px] text-[70px]/[1] max-laptop:max-w-full max-laptop:text-6xl max-tablet:text-5xl max-mobile:text-3xl max-tablet:mb-3">Make Life Easier for the Family:</h1>
                    <p className="mb-16 text-[28px]/[1.07] font-light max-tablet:text-xl max-tablet:mb-8">Find Babysitters Online for All Occasions</p>
                    <Link to="/nannies" className="group flex justify-center items-center gap-[18px] w-[230px] h-15 text-xl border border-bg-secondary/40 rounded-[30px]">Get started
                        <Icon name="icon-arrow" className="w-4 h-4 fill-current group-hover:rotate-52 group-focus:rotate-52 group-active:rotate-52 transition-transform duration-250 ease-in-out" />
                    </Link>
                </div>
                <div className="relative w-[50%] h-full bg-[url('/images/hero.jpg')] bg-cover bg-center max-laptop:hidden">
                    <div className="absolute bottom-[50px] right-[50px] flex gap-4 items-center p-8 w-[284px] h-[118px] bg-bg-secondary rounded-[20px]">
                        <div className="flex justify-center items-center w-[54px] h-[54px] text-bg-secondary bg-tomato rounded-[13px]">
                            <Icon name="icon-check" className="w-7 h-7 fill-current" />
                        </div>
                        <div className="flex flex-col gap-[6px]">
                            <p className="text-main/50">Experienced nannies</p>
                            <p className="text-2xl font-bold">15,000</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}