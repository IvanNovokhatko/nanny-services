import type { Route } from "./+types/home";
import Header from "~/components/Header/Header";
import Hero from "~/components/Hero/Hero";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home" },
    { name: "description", content: "Find experienced babysitters for your family with Nanny.Services." },
  ];
}

export default function Home() {
  return (
    <>
        <div className="relative mx-8 my-8 h-[calc(100dvh-64px)] bg-tomato rounded-[30px] overflow-hidden">
          <Header />
          <Hero />
        </div>
    </>
  );
}