
# Gourmet Haven - A Modern Restaurant Website

Gourmet Haven is a beautifully designed, fully responsive website for a modern restaurant. Built with the latest web technologies, it provides a seamless user experience for customers to explore the menu, book a table, and learn more about the restaurant.

## Features

- **Homepage:** A stunning landing page that captures the essence of the restaurant, featuring:
  - A captivating hero section with a call-to-action.
  - An "About Us" section to share the restaurant's story.
  - A services section to highlight what the restaurant offers.
  - A filterable menu section to showcase the dishes.
  - A testimonials section to build trust with potential customers.
  - A reservation section to encourage bookings.
- **About Us Page:** A dedicated page that delves deeper into the restaurant's history, mission, and the talented team behind it.
- **Services Page:** A comprehensive overview of the services offered, such as fine dining, delivery, catering, and more.
- **Menu Page:** A full menu page with category filtering and a section for daily specials, providing a complete dining preview.
- **Blog Page:** A blog with a featured post and a list of all articles, allowing the restaurant to share news and stories.
- **Contact Us Page:** A user-friendly contact page with a form, contact details, and an embedded map for easy location.
- **Book a Table Page:** A dedicated page for making reservations, with a detailed form for a smooth booking process.
- **Responsive Design:** The website is meticulously crafted to be fully responsive, ensuring a perfect viewing experience on all devices, from desktops to mobile phones.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) 15 (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com) 4
- **Language:** [TypeScript](https://www.typescriptlang.org)
- **Icons:** [Lucide React](https://lucide.dev/guide/react)
- **Linting:** [ESLint](https://eslint.org)


## Folder Structure

```
. 
├── .next/ # Next.js build output
├── node_modules/ # Project dependencies
├── public/ # Static assets
│   ├── assets/
│   └── ...
├── src/ # Source code
│   ├── app/ # App Router
│   │   ├── (commonLayout)/ # Common layout for all pages
│   │   │   ├── about-us/
│   │   │   ├── blog/
│   │   │   ├── book-table/
│   │   │   ├── contact-us/
│   │   │   ├── menu/
│   │   │   ├── services/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx # Homepage
│   │   ├── globals.css
│   │   └── layout.tsx # Root layout
│   ├── components/ # React components
│   │   ├── About/
│   │   ├── Blog/
│   │   ├── Booking/
│   │   ├── Contact/
│   │   ├── Home/
│   │   ├── Menu/
│   │   ├── Services/
│   │   └── shared/ # Shared components like Header and Footer
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts
└── tsconfig.json
```


## License

Distributed under the MIT License. See `LICENSE` for more information.
