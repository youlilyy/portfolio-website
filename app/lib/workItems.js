// Add a new project by appending one object to this array.
// thumbnail = shown in the top carousel
// images = shown in the bottom-right sub-carousel (screenshots/process shots)

const workItems = [
    {
    id: "pacefield-founding-engineer",
    title: "Pacefield Founding Engineer",
    dateRange: "Jun 2026 - Present",
    tags: ["Product Design"],
    tools: ["Figma"],
    thumbnail: "/assets/pacefield-logo.png",

    content: [
      { type: "text", text: "First paragraph of your write-up goes here." },
      { type: "image", src: "/assets/brand-identity.jpg", alt: "Brand identity design" },
      { type: "image", src: "/assets/app-design.jpg", alt: "App design" },
      { type: "text", text: "More talking about the process..." },
    ],
  },
  {
    id: "utmist-graphic-designer",
    title: "UTMIST Graphic Designer",
    dateRange: "Oct 2025 - Apr 2026",
    tags: ["Customer Engagement", "Promotional Graphics", "Website Design"],
    tools: ["Figma", "Canva", "Adobe Photoshop"],
    thumbnail: "/assets/utmist-logo.png",

    content: [
  { type: "text", text: "First paragraph of your write-up goes here." },
  {
    type: "imageRow",
    images: [
      { src: "/assets/utmist-1.png", alt: "Poster design" },
      { src: "/assets/utmist-2.png", alt: "DevCon" },
      { src: "/assets/utmist-3.png", alt: "Workshop" },
    ],
  },
     { type: "text", text: "More talking about the process..." },
  {
    type: "imageRow",
    images: [
      { src: "/assets/utmist-4.png", alt: "DevCon" },
      { src: "/assets/utmist-5.png", alt: "Workshop" },
    ],
  },
],
    },
  {
    id: "game-ui",
    title: "Purpl Studios Freelance Game UI Artist",
    dateRange: "Jun 2025 - Present",
    tags: ["Product Design"],
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator"],
    description: "Description goes here.",
    thumbnail: "/assets/game-logo.png",
    content: [
      { type: "text", text: "First paragraph of your write-up goes here." },
     {
      type: "imageRow",
      images: [
        { src: "/assets/game-4.png", alt: "DevCon" },
        { src: "/assets/game-5.png", alt: "Workshop" },
       ],
     },
    {
      type: "imageRow",
      images: [
        { src: "/assets/game-1.png", alt: "DevCon" },
        { src: "/assets/game-2.png", alt: "Workshop" },
        { src: "/assets/game-3.png", alt: "Workshop" },
       ],
     },
    ],
  },
  {
    id: "yearbook-crew",
    title: "Yearbook Co-Editor",
    dateRange: "Sept 2022 - Jun 2025",
    tags: ["Product Design"],
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    description: "Description goes here.",
    thumbnail: "/assets/acci-yearbook-logo.png",
    content: [
      { type: "text", text: "More talking about the process..." },
     {
      type: "imageRow",
      images: [
        { src: "/assets/yearbook-1.jpg", alt: "DevCon" },
        { src: "/assets/yearbook-2.jpg", alt: "Workshop" },
       ],
     },
     { type: "text", text: "More talking about the process..." },
    {
      type: "imageRow",
      images: [
        { src: "/assets/yearbook-3.jpg", alt: "" },
        { src: "/assets/yearbook4.jpg", alt: "" },
       ],
     },
       {
      type: "imageRow",
      images: [
        { src: "/assets/yearbook-5.jpg", alt: "" },
        { src: "/assets/yearbook-6.jpg", alt: "" },
       ],
     },
    ],
  },

  {
    id: "instagram-designer",
    title: "Graduating Class Instagram Graphic Designer",
    dateRange: "Jan 2025 - Present",
    tags: ["Product Design"],
    tools: ["Figma"],
    description: "Description goes here.",
    thumbnail: "/assets/grad-logo.png",
    content: [
      { type: "text", text: "First paragraph of your write-up goes here." },
     {
      type: "imageRow",
      images: [
        { src: "/assets/insta-1.jpg", alt: "DevCon" },
        { src: "/assets/insta-2.jpg", alt: "Workshop" },
       ],
     },
     {
      type: "imageRow",
      images: [
        { src: "/assets/insta-3.jpg", alt: "DevCon" },
        { src: "/assets/insta-4.jpg", alt: "Workshop" },
        { src: "/assets/insta-5.jpg", alt: "Workshop" },
       ],
     },
    ],
  },

  {
    id: "school-website-design",
    title: "Website Design Committee Member",
    dateRange: "Jan 2025 - Present",
    tags: ["Product Design"],
    tools: ["Figma"],
    description: "Description goes here.",
    thumbnail: "/assets/website-design-logo.png",
    content: [
      { type: "text", text: "First paragraph of your write-up goes here." },
      { type: "image", src: "/assets/website-1.jpg", alt: "Poster design" },
      { type: "text", text: "More talking about the process..." },
    ],
  },
  {
    id: "movie-poster",
    title: "Movie Poster Design",
    dateRange: "Jan 2025 - Present",
    tags: ["Typography"],
    tools: ["Figma"],
    description: "Description goes here.",
    thumbnail: "/assets/movie-poster.png",
    content: [
      { type: "text", text: "First paragraph of your write-up goes here." },
      { type: "image", src: "/assets/movie-poster.jpg", alt: "Poster design" },
    ],
  },
    {
    id: "stem-graphics-manager",
    title: "YouthForSTEM Graphics Manager",
    dateRange: "Jan 2025 - Present",
    tags: ["Product Design"],
    tools: ["Figma"],
    description: "Description goes here.",
    thumbnail: "/assets/yfs-logo.png",
    content: [
      { type: "text", text: "First paragraph of your write-up goes here." },
     {
      type: "imageRow",
      images: [
        { src: "/assets/yfs-1.jpg", alt: "DevCon" },
        { src: "/assets/yfs-2.jpg", alt: "Workshop" },
        { src: "/assets/yfs-3.jpg", alt: "Workshop" },
        { src: "/assets/yfs-4.jpg", alt: "Workshop" },
       ],
     },
    ],
  },
];

export default workItems;