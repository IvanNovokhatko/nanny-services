import { Link } from "react-router";
import { Icon } from "../Icon/Icon";
import { useLocation } from "react-router";
import { Button } from "~/components/ui/button";
import { useAuth } from "~/components/AuthProvider/AuthProvider";
import { logoutUser } from "~/lib/api";
import LoginForm from "~/components/LoginForm/LoginForm";
import RegistrationForm from "~/components/RegistrationForm/RegistrationForm";
import { toast } from "sonner";

export default function Header() {
    const { pathname } = useLocation();
    const { user, loading } = useAuth();

    async function handleLogout() {
        try {
            await logoutUser();
            toast.success("You have been logged out.");
        } catch {
            toast.error("Unable to log out. Please try again.");
        }
    }

    return (
        <>
            <header className={`text-bg-secondary font-normal leading-[1.25] max-laptop:px-16 max-tablet:px-8 max-mobile:px-4 ${pathname === "/" ? "fixed z-10 w-[calc(100%-64px)] border-b border-bg-secondary/40" : "bg-tomato"}`}>
                <div className="flex justify-between items-center mx-auto w-full max-w-[1184px] h-22 max-tablet:gap-6 max-tablet:justify-center max-mobile:flex-col max-mobile:gap-3 max-mobile:h-auto max-mobile:py-4">
                    <Link to="/" className="text-2xl/[1.17] hover:opacity-80 focus:opacity-80 active:opacity-80 transition-opacity duration-250 ease-in-out">Nanny.Services</Link>

                    <nav className={`flex gap-10 font-light max-mobile:flex-col max-mobile:gap-3 ${pathname === "/" ? "ml-auto max-laptop:ml-0" : ""}`}>
                        <Link to="/" className="hover:opacity-80 focus:opacity-80 active:opacity-80 transition-opacity duration-250 ease-in-out">Home</Link>
                        <Link to="/nannies" className="relative hover:opacity-80 focus:opacity-80 active:opacity-80 transition-opacity duration-250 ease-in-out">Nannies
                            {pathname === "/nannies" ? <span className="absolute w-2 h-2 -bottom-[10px] right-[calc(50%-4px)] bg-bg-secondary rounded-full max-mobile:bottom-[6px] max-mobile:-right-3"></span> : ""}
                        </Link>
                        {user && pathname !== "/" && <Link to="/favorites" className=" relative hover:opacity-80 focus:opacity-80 active:opacity-80 transition-opacity duration-250 ease-in-out">Favorites
                            {pathname === "/favorites" ? <span className="absolute w-2 h-2 -bottom-[10px] right-[calc(50%-4px)] bg-bg-secondary rounded-full max-mobile:bottom-[5px] max-mobile:-right-3"></span> : ""}
                        </Link>}
                    </nav>
                    
                    <div className={`flex w-[303px] shrink-0 justify-end max-laptop:w-auto ${pathname === "/" ? "ml-[92px] max-laptop:ml-[10px] max-tablet:ml-0 max-mobile:justify-center" : ""}`}>
                    {loading ? <p>Loading...</p> : user ? (
                        <div className="flex items-center gap-6 max-mobile:flex-col max-mobile:gap-3">
                            <div className="flex items-center gap-[14px]">
                                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-bg-secondary text-tomato">
                                    <Icon name="icon-user" className="h-6 w-6 fill-current" />
                                </div>
                                <p className="text-lg/[1.11]">{user.displayName || "User"}</p>
                            </div>
                            <Button variant="default" onClick={handleLogout} className="h-12 w-[134px] rounded-[30px] border border-bg-secondary/40 bg-transparent px-6 text-bg-secondary hover:bg-bg-secondary hover:text-tomato focus:bg-bg-secondary focus:text-tomato active:bg-bg-secondary active:text-tomato">Log out</Button>
                        </div>
                    ) : (
                        <div className="flex gap-2 max-mobile:flex-col max-mobile:gap-3">
                            <LoginForm />
                            <RegistrationForm />
                        </div>
                    )}
                    </div>
                </div>
            </header>
        </>
    );
}