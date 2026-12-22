import type { Route } from "../+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Favorites" },
    { name: "description", content: "Welcome to Favorites!" }, // <<< To be changed
  ];
}

export default function Favorites() {
  return (
    <></>
  );
}