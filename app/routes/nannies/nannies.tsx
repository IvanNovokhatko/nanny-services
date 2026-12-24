import type { Route } from "../+types/home";
import Filters from "~/components/Filters/Filters";
import NannyList from "~/components/NannyList/NannyList";
import LoadMore from "~/components/LoadMore/LoadMore";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Nannies" },
    { name: "description", content: "Welcome to Nannies! Beware, they will eat your kid alive!" }, // <<< To be changed
  ];
}

export default function Nannies() {
  const nannyExample = [
    {
    name: "Anna Shevchenko",
    avatar_url: "https://ftp.goit.study/img/avatars/23.jpg",
    birthday: "1996-04-10T22:25:57.010+00:00",
    experience: "5 years",
    reviews: [
      {
        reviewer: "Olga K.",
        rating: 5,
        comment: "Anna is wonderful! My kids loved her and she was always punctual."
      },
      {
        reviewer: "Petr S.",
        rating: 4,
        comment: "She's great, but sometimes she had to reschedule on short notice."
      }
    ],
    education: "Bachelor's in Early Childhood Education, First Aid Certified",
    kids_age: "1 to 6 years old",
    price_per_hour: 15,
    location: "Kyiv, Ukraine",
    about: "I love children and have been working with them for over 5 years. I believe in creating a positive and nurturing environment for kids. I also love outdoor activities and crafts.",
    characters: ["patient", "energetic", "creative", "punctual"],
    rating: 4.5
    },
    {
    name: "Anna Shevchenko",
    avatar_url: "https://ftp.goit.study/img/avatars/23.jpg",
    birthday: "1996-04-10T22:25:57.010+00:00",
    experience: "5 years",
    reviews: [
      {
        reviewer: "Olga K.",
        rating: 5,
        comment: "Anna is wonderful! My kids loved her and she was always punctual."
      },
      {
        reviewer: "Petr S.",
        rating: 4,
        comment: "She's great, but sometimes she had to reschedule on short notice."
      }
    ],
    education: "Bachelor's in Early Childhood Education, First Aid Certified",
    kids_age: "1 to 6 years old",
    price_per_hour: 15,
    location: "Kyiv, Ukraine",
    about: "I love children and have been working with them for over 5 years. I believe in creating a positive and nurturing environment for kids. I also love outdoor activities and crafts.",
    characters: ["patient", "energetic", "creative", "punctual"],
    rating: 4.5
    },
    {
    name: "Anna Shevchenko",
    avatar_url: "https://ftp.goit.study/img/avatars/23.jpg",
    birthday: "1996-04-10T22:25:57.010+00:00",
    experience: "5 years",
    reviews: [
      {
        reviewer: "Olga K.",
        rating: 5,
        comment: "Anna is wonderful! My kids loved her and she was always punctual."
      },
      {
        reviewer: "Petr S.",
        rating: 4,
        comment: "She's great, but sometimes she had to reschedule on short notice."
      }
    ],
    education: "Bachelor's in Early Childhood Education, First Aid Certified",
    kids_age: "1 to 6 years old",
    price_per_hour: 15,
    location: "Kyiv, Ukraine",
    about: "I love children and have been working with them for over 5 years. I believe in creating a positive and nurturing environment for kids. I also love outdoor activities and crafts.",
    characters: ["patient", "energetic", "creative", "punctual"],
    rating: 4.5
    }
  ];

  return (
    <>
      <section className="mx-auto my-16 w-full max-w-[1184px]">
        <Filters />
        <NannyList nannies={nannyExample} />
        <LoadMore />
      </section>
    </>
  );
}