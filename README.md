<div align="center">

# Nanny.Services

**A simple way to find trusted childcare for your family.**

Browse nanny profiles, compare their experience and ratings, and save your favorites in one place.

[View the Figma design](https://www.figma.com/design/IHpBKANkGCyEq0aEZXJdKp/Nanny-Sevices--Copy-?node-id=0-1&p=f&t=iWbdGWFRpaJipTMw-0)

</div>

---

## About

Nanny.Services is a responsive web application for discovering babysitters. Families can browse nanny profiles, use filters to narrow the list, and create an account to manage a personal favorites list.

## Features

- **Home:** introduction to the service and a call to explore nanny profiles.
- **Nannies:** browse profiles, sort by name or rating, filter by hourly price, and load more results in batches.
- **Nanny profiles:** view experience, location, hourly rate, characteristics, and parent reviews.
- **Favorites:** save and remove profiles; favorites are associated with the signed-in Firebase user and persist across visits.
- **Account access:** register, log in, and log out with Firebase Authentication.
- **Appointment request:** open a form from a nanny profile, with required-field validation.
- **Responsive layout:** designed for desktop, tablet, and mobile screens.

## Tech stack

| Area                 | Technologies                                        |
| -------------------- | --------------------------------------------------- |
| UI                   | React, TypeScript, React Router                     |
| Styling              | Tailwind CSS, shadcn/ui, Base UI                    |
| Forms and validation | React Hook Form, Yup, `@hookform/resolvers`         |
| Backend services     | Firebase Authentication, Firebase Realtime Database |
| Build tooling        | Vite                                                |

## Design

The interface follows the supplied [Figma layout](https://www.figma.com/design/IHpBKANkGCyEq0aEZXJdKp/Nanny-Sevices--Copy-?node-id=0-1&p=f&t=iWbdGWFRpaJipTMw-0), with responsive adaptations for smaller screens.

## Getting started

### Requirements

- Node.js (LTS recommended)
- npm
- A Firebase project with Authentication and Realtime Database enabled

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal when the server starts.

### Available scripts

| Command             | Purpose                                        |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Start the development server                   |
| `npm run typecheck` | Generate route types and run TypeScript checks |
| `npm run build`     | Create the production build                    |
| `npm run start`     | Serve the production build                     |

## Firebase setup

The Firebase app is initialized in `app/lib/firebase.ts`. Configure it with your Firebase project settings, enable the sign-in methods used by the app, and populate the Realtime Database with nanny records. Keep production credentials and database security rules private and appropriately restricted.

Nanny records should include the fields consumed by the application: `name`, `avatar_url`, `birthday`, `experience`, `reviews`, `education`, `kids_age`, `price_per_hour`, `location`, `about`, `characters`, and `rating`.

## Main routes

| Route        | Description                      |
| ------------ | -------------------------------- |
| `/`          | Home page                        |
| `/nannies`   | Browse and filter nanny profiles |
| `/favorites` | Signed-in user's saved profiles  |
