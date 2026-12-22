import type { Route } from "../+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Nannies" },
    { name: "description", content: "Welcome to Nannies!" }, // <<< To be changed
  ];
}

export default function Nannies() {
  return (
    <></>
  );
}