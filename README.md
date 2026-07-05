# IT Legend

IT Legend is a course-details web application built with Next.js, React, TypeScript, and Tailwind CSS. The project currently focuses on a learning experience page where users can view course content, play preview videos, browse materials, track progress, open PDFs, review weekly curriculum items, and read or submit comments.

## Features

- **Course landing flow** from the home page to the courses route.
- **Course details page** with breadcrumb navigation, course title, video player, and responsive layout.
- **Responsive course player** that can switch between wide and compact layouts.
- **Course materials summary** including duration, lessons, enrolled students, language, ratings, reviews, quizzes, and certificates.
- **Weekly curriculum list** with locked/unlocked learning items, videos, quizzes, and PDF resources.
- **Student progress panel** that displays the learner's completion percentage.
- **Comments section** for displaying learner feedback.
- **Reusable shared UI components** for buttons, modals, overlays, and close actions.

## Tech Stack

- **Framework:** Next.js 16 App Router
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animation:** GSAP
- **Linting:** ESLint with Next.js configuration
- **Formatting:** Prettier with Tailwind CSS class sorting

## Project Structure

```text
app/
  courses/
    [id]/page.tsx       # Dynamic course details route
    page.tsx            # Courses entry page
  globals.css           # Global styles and Tailwind theme values
  layout.tsx            # Root layout
  page.tsx              # Home page

src/
  courseDetails/
    components/         # Course details UI components
    data/               # Mock course and leaderboard data
    hooks/              # Course player behavior
    interfaces/         # TypeScript interfaces
    index.tsx           # Course details page composition
  shared/
    components/         # Reusable UI components
    utils/              # Shared helper functions
```
