import logo from "./images/logo.png";
import flower from "./art/flower.png?url";
import flowerBlue from "./art/flower-blue.png?url";
import petalsTeal from "./art/petals-teal.webp?url";
import dotsPeach from "./art/dots-peach.webp?url";
import lastBundle from "./art/past/last-bundle.jpg";
import holiday2023 from "./art/past/holiday-2023.jpg";
import summer2024 from "./art/past/summer-2024.jpg";
import holiday2024 from "./art/past/holiday-2024.jpg";
import spring2025 from "./art/past/spring-2025.jpg";
import reachMorePeople2026 from "./art/past/reach-more-people-2026.jpg";

// Every date, price and link for this bundle. Change it here and all pages update.
export const settings = {
  name: "Grow Your Email List Bundle",
  audience: "health professionals and service providers",
  logo,
  art: { flower, flowerBlue, petalsTeal, dotsPeach, lastBundle },
  pastBundles: [
    { name: "The Thriving Business Holiday Bundle", when: "December 2023", image: holiday2023 },
    { name: "The Thriving Business Summer Bundle", when: "July 2024", image: summer2024 },
    { name: "The Thriving Business Holiday Bundle", when: "December 2024", image: holiday2024 },
    { name: "The Thriving Business Spring Bundle", when: "Spring 2025", image: spring2025 },
    { name: "Reach More People Bundle", when: "January 2026", image: reachMorePeople2026 },
  ],

  // Turn each page on when it's ready. While a page is false,
  // its address sends people to the contributor page.
  pagesLive: {
    signup: false,
    thankYou: false,
    gifts: false,
  },

  bundleDates: "February 22 to 28, 2027",
  bundleDatesShort: "February 22 to 28",
  giftsWorkThrough: "Sunday, March 28, 2027",

  // The page switches itself to "submissions are closed" at this moment (11:59 PM ET).
  submissionsClose: "2027-01-29T23:59:59-05:00",
  deadline: "Friday, January 29, 2027, at 11:59 PM ET",
  deadlineShort: "Friday, January 29",

  priceRange: "$10 to $100",

  forms: {
    contributor: "https://airtable.com/appybPZb99OLvkCZm/pag58A4vng1Fxy2m6/form",
    contributorEmbed: "https://airtable.com/embed/appybPZb99OLvkCZm/pag58A4vng1Fxy2m6/form",
    // Kit form action for the public sign-up page, e.g. https://app.kit.com/forms/0000000/subscriptions
    signup: "",
    // Kit form action for "Remind me" (Kit form 10406824). If this is empty, the reminder box is hidden on the live site.
    remind: "https://app.kit.com/forms/10406824/subscriptions",
  },

  sponsor: {
    open: true, // set to false when all spots are sold
    spots: "four",
    price: "$127",
    checkout: "https://whitneybateson.thrivecart.com/bundle-sponsor-2027/",
  },

  mockupTemplate:
    "https://www.canva.com/design/DAGhFfKFX9k/j_drAzdbUoMjiVj0bf70ZA/view?utm_content=DAGhFfKFX9k&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink&mode=preview",
  email: "admin@whitneybateson.com",
  analyticsId: "G-H7YP1941S5", // same Google Analytics ID as the DFY Funnel offer page
};
