// Add a new project by appending one object to this array.
// thumbnail = shown in the top carousel
// images = shown in the bottom-right sub-carousel (screenshots/process shots)

const workItems = [
    {
    id: "pacefield-founding-engineer",
    title: "Pacefield Founding Engineer",
    dateRange: "Jun 2026 - Present",
    tags: ["Product Design", "UI/UX"],
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Canva", "Procreate"],
    thumbnail: "/assets/pacefield-logo.png",

    content: [
      { type: "text", text: "Pacefield is a community-building fitness app, focused on letting people thrive at their own pace."},
      { type: "text", text: "I used customer journey mapping and surveys to understand our users, then applied those insights to both the brand and product design."},
      { type: "text", text: "Here, I ran quick surveys on which colour felt friendlier, more community-driven. 80% picked the green, which helped me learn how much colour alone shapes how an app is read before anyone even reads the name." },
      { type: "imageRow", images: [ {src: "/assets/brand-identity.jpg", alt: "Brand identity design" }, {src: "/assets/pacefield-blue.jpg", alt:""},]},
      { type: "text", text: "The customer journey mapping showed gaps in user returns. So I focused on designing the home screen to give people a reason to open the app again, such as upcoming activities, events happening nearby, and an easy way to join in."},
      { type: "image", src: "/assets/app-design.jpg", alt: "App design" },
    ],
  },
  {
    id: "utmist-graphic-designer",
    title: "UTMIST Graphic Designer",
    dateRange: "Oct 2025 - Apr 2026",
    tags: ["Engagement-Oriented Design", "Graphic Design", "Website Design"],
    tools: ["Figma", "Canva", "Adobe Photoshop"],
    thumbnail: "/assets/utmist-logo.png",

    content: [
  { type: "text", text: "UTMIST is North America's largest student-led organization for Artificial Intelligence and Machine Learning." },
  { type: "text", text: "For event graphics, people scroll fast. This is why I priortized information hierarchy. I believe design is about how well you can convey the information people actually need." },
  {
    type: "imageRow",
    images: [
      { src: "/assets/utmist-1.png", alt: "Poster design" },
      { src: "/assets/utmist-2.png", alt: "DevCon" },
      { src: "/assets/utmist-3.png", alt: "Workshop" },
    ],
  },
  { type: "text", text: "For the website redesign, the focus was to make it more cohesive with UTMIST's brand identity and UTMIST'S instagram, while also improving user experience." },
  { type: "text", text: "Through this, I learned about keeping a consistent visual language and building reusable components, so that wireframes and design elements stayed consistent across the site."},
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
    title: "Purple Studios Freelance Game UI Artist",
    dateRange: "Jun 2025 - Present",
    tags: ["UI/UX", "Game Design"],
    tools: ["Figma", "Adobe Photoshop"],
    thumbnail: "/assets/game-logo.png",
    content: [
      { type: "text", text: "I design menus, dashboards, and reward pop-ups to fit the game's style. As well as, occasional VFX effects." },
     {type: "text", text: "This was for a Roblox game, so the UI needed to appeal to a young audience. I used bright colors, big rewards, and high contrast."},
    {
      type: "imageRow",
      images: [
        { src: "/assets/game-1.png", alt: "DevCon" },
        { src: "/assets/game-2.png", alt: "Workshop" },
        { src: "/assets/game-3.png", alt: "Workshop" },
       ],
     },
    {
      type: "imageRow",
      images: [
        { src: "/assets/game-4.png", alt: "DevCon" },
        { src: "/assets/game-5.png", alt: "Workshop" },
       ],
     },
    ],
  },
  {
    id: "yearbook-crew",
    title: "Yearbook Co-Editor",
    dateRange: "Sept 2022 - Jun 2025",
    tags: ["Visual Consistency", "Project Management", "Print Production"],
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    thumbnail: "/assets/acci-yearbook-logo.png",
    content: [
      { type: "text", text: "As Yearbook Co-Editor, I helped lead a team of layout artists and photographers, gave feedback, iterated and ensured consistent formatting, typography, and visual style across multiple spreads." },
  
      {type: "text", text: "The core challenge was staying consistent with the year's theme across every spread, while still making sure hundreds of different students could find something in the book that felt relevant to them."},
      {
      type: "imageRow",
      images: [
        { src: "/assets/yearbook-1.jpg", alt: "DevCon" },
        { src: "/assets/yearbook-2.jpg", alt: "Workshop" },
       ],
     },
     { type: "text", text: "In addition to that, working with the printing company taught me about real-world print production, such as margins, trim lines, and other technical constraints." },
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
    title: "Graduation Instagram Graphic Designer",
    dateRange: "May 2025 - Jun 2025",
    tags: ["Engagement-Oriented Design"],
    tools: ["Canva"],
    thumbnail: "/assets/grad-logo.png",
    content: [
      { type: "text", text: "I designed promotional graphics for my school’s graduation account, creating event-focused visuals." },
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
    dateRange: "Oct 2024 - Jan 2024",
    tags: ["UI/UX", "Website Design"],
    tools: ["Figma"],
    thumbnail: "/assets/website-design-logo.png",
    content: [
      { type: "text", text: "As part of the Website Design Committee, I helped create wireframes and mockups for a redesign of my school's website." },
      { type: "text", text: "I learned a lot about spacing, like how much it can affect the user's experience. It also taught me about user journeys, and how to use that insight to improve the overall experience." },
      { type: "image", src: "/assets/website-1.jpg", alt: "Poster design" },
    ],
  },
  {
    id: "movie-poster",
    title: "Movie Poster Design",
    dateRange: "Dec 2024",
    tags: ["Visual Storytelling", "Composition", "Photo Manipulation", "Typography"],
    tools: ["Adobe Photoshop"],
    thumbnail: "/assets/movie-poster.png",
    content: [
      { type: "text", text: "This was my culminating project for Grade 11 Visual Design." },
      { type: "text", text: "My task was to portray the movie's story subtly through the poster using visual design. The hardest part was compositon, such as manipulataing photos I took seperately and creating that atomsphere I wanted the movie to be viewed and portrayed as." },
      { type: "image", src: "/assets/movie-poster.jpg", alt: "Poster design" },
    ],
  },
    {
    id: "stem-graphics-manager",
    title: "YouthForSTEM Graphics Manager",
    dateRange: "October 2023 - Mar 2024",
    tags: ["Promotional Graphics"],
    tools: ["Canva"],
    thumbnail: "/assets/yfs-logo.png",
    content: [
      { type: "text", text: "A non-profit organization, where I managed the graphics deparment very briefly." },
      { type: "text", text: "I designed promotional graphics for events, speaker announcements, and social posts, which helped boost event sign-ups by 40%." },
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