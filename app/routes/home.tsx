import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home" },
    { name: "description", content: "Welcome to Your New Home! The old one was taken by the bank, congratulations!" }, // <<< To be changed
  ];
}

export default function Home() {
  return (
    <></>
  );
}