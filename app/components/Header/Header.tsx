import { Link } from "react-router";
import { Icon } from "../Icon/Icon";
import { useLocation } from "react-router";

export default function Header() {
    const { pathname } = useLocation();

    return (
        <>
            <header className={`text-bg-secondary font-normal leading-[1.25] ${pathname === "/" ? "fixed z-10 w-[calc(100%-64px)] border-b border-bg-secondary/40" : "bg-tomato"}`}>
                <div className="flex justify-between items-center mx-auto w-full max-w-[1184px] h-22">
                    <Link to="/" className="text-2xl/[1.17] hover:opacity-80 focus:opacity-80 transition-opacity duration-250 ease-in-out">Nanny.Services</Link>

                    <nav className={`flex gap-10 font-light ${pathname === "/" ? "ml-auto" : ""}`}>
                        <Link to="/" className="hover:opacity-80 focus:opacity-80 transition-opacity duration-250 ease-in-out">Home</Link>
                        <Link to="/nannies" className="relative hover:opacity-80 focus:opacity-80 transition-opacity duration-250 ease-in-out">Nannies
                            {pathname === "/nannies" ? <span className="absolute w-2 h-2 -bottom-[10px] right-[calc(50%-4px)] bg-bg-secondary rounded-full"></span> : ""}
                        </Link>
                        {pathname !== "/" && <Link to="/favorites" className=" relative hover:opacity-80 focus:opacity-80 transition-opacity duration-250 ease-in-out">Favorites
                            {pathname === "/favorites" ? <span className="absolute w-2 h-2 -bottom-[10px] right-[calc(50%-4px)] bg-bg-secondary rounded-full"></span> : ""}
                        </Link>}
                    </nav>
                    
                    <div className={`flex gap-2 ${pathname === "/" ? "ml-[92px]" : ""}`}>
                        <button className="flex justify-center items-center w-[124px] h-12 border border-bg-secondary/40 rounded-[30px] hover:bg-bg-secondary hover:text-tomato focus:bg-bg-secondary focus:text-tomato transition-colors duration-250 ease-in-out">Log In</button>
                        <button className={`flex justify-center items-center w-[168px] h-12 bg-tomato rounded-[30px] hover:bg-bg-secondary hover:text-tomato focus:bg-bg-secondary focus:text-tomato transition-colors duration-250 ease-in-out ${pathname === "/" ? "" : "border border-bg-secondary/40"}`}>Registration</button>
                    </div>

                    <div className={`hidden flex gap-6 ${pathname === "/" ? "ml-[92px]" : ""}`}>
                        <div className="flex gap-[14px] items-center">
                            <div className="flex justify-center items-center w-10 h-10 bg-bg-secondary text-tomato rounded-[10px]">
                                <Icon name="icon-user" className="w-6 h-6 fill-current" />
                            </div>
                            <p className="text-lg/[1.11]">Ilona</p>
                        </div>
                        <button className="flex justify-center items-center w-[134px] h-12 border border-bg-secondary/40 rounded-[30px] hover:bg-bg-secondary hover:text-tomato focus:bg-bg-secondary focus:text-tomato transition-colors duration-250 ease-in-out">Log out</button>
                    </div>
                </div>
            </header>
        </>
    );
}