export const NAV_LINKS = [
  { 
    label: "Explore", 
    href: "#", 
    hasDropdown: true,
    dropdownType: "simple",
    dropdownItems: [
      { label: "Popular", icon: "ri-funds-line", featured: true },
      { label: "New and Noteworthy", icon: "ri-sparkling-2-line", featured: true },
      { type: "divider" },
      { label: "Product Design" },
      { label: "Web Design" },
      { label: "Animation" },
      { label: "Branding" },
      { label: "Illustration" },
      { label: "Mobile" },
      { label: "Typography" },
      { label: "Print" },
    ]
  },
  { 
    label: "Hire Talent", 
    href: "#", 
    hasDropdown: true,
    dropdownType: "complex",
    sections: [
      {
        items: [
          { label: "Start Project Brief", desc: "Get recommendations and proposals", icon: "ri-file-text-line" },
          { label: "Browse Profiles", desc: "Find and message talent directly", icon: "ri-group-line" },
          { label: "Explore Services", desc: "Hire quickly with pre-packaged services", icon: "ri-price-tag-3-line" },
        ]
      },
      {
        sideItems: [
          { label: "Browse Design Agencies", icon: "ri-arrow-right-line" },
          { label: "Post a Full-Time Job", icon: "ri-arrow-right-line" },
        ]
      }
    ],
    footer: { label: "Learn more about how hiring works on Dribbble", icon: "ri-book-open-line", href: "#" }
  },
  { 
    label: "Get Hired", 
    href: "#", 
    hasDropdown: true,
    dropdownType: "complex",
    sections: [
      {
        items: [
          { label: "Browse Project Briefs", desc: "Send proposals to clients", icon: "ri-list-check" },
          { label: "Add a Service", desc: "Let clients purchase your services", icon: "ri-add-box-line" },
          { label: "Apply to Full-Time Jobs", desc: "View open design roles", icon: "ri-briefcase-line" },
        ]
      },
      {
        sideItems: [
          { label: "Upgrade to Pro", icon: "ri-arrow-right-line" },
          { label: "Advertise with Us", icon: "ri-arrow-right-line" },
        ]
      }
    ],
    footer: { label: "Learn more about getting hired on Dribbble", icon: "ri-book-open-line", href: "#" }
  },
  { 
    label: "Community", 
    href: "#", 
    hasDropdown: true,
    dropdownType: "community",
    sections: [
      {
        items: [
          { label: "Blog", desc: "Design inspiration, stories, and tips", icon: "ri-layout-grid-line" },
          { label: "Playoffs", desc: "Join creative challenges and show your skills", icon: "ri-trophy-line" },
          { label: "Help Center", desc: "Get quick answers and learn how to use Dribbble", icon: "ri-question-line" },
        ]
      }
    ],
    socials: [
      { icon: "ri-instagram-line", href: "#" },
      { icon: "ri-twitter-x-line", href: "#" },
      { icon: "ri-pinterest-line", href: "#" },
      { icon: "ri-youtube-line", href: "#" },
      { icon: "ri-tiktok-line", href: "#" },
      { icon: "ri-threads-line", href: "#" },
    ]
  },
];

export const POPULAR_TAGS = [
  "dashboard",
  "landing page",
  "e-commerce",
  "logo",
  "card",
  "icons",
];

export const HERO_VIDEOS = [
  {
    video: "https://cdn.dribbble.com/uploads/67244/original/e409cf3e68ef795fe27c954d7e45a692.mp4?1765339903",
    poster: "https://cdn.dribbble.com/uploads/67277/original/c749274d68333d6cf6681f60c9440108.jpeg?1765393754",
    name: "Igor Savelev",
    avatar: "https://cdn.dribbble.com/users/481951/avatars/normal/4fc38bd50cdee9b1bbe1f9e1d1f22683.jpg?1643341651",
    profile: "/isavelev"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67246/original/06ac541cf318b4dd4bfadcf4f7ce588e.mp4?1765339944",
    poster: "https://cdn.dribbble.com/uploads/67279/original/da321663066e3a510fdcaa827f03be0c.jpeg?1765393849",
    name: "Nadya Chunikhina",
    avatar: "https://cdn.dribbble.com/users/2203197/avatars/normal/41c750ab032e2eca91ef43c6fb2d648b.png?1715411380",
    profile: "/Nadezhda_C"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67247/original/69a988bc119b79905f466784ca881a31.mp4?1765339966",
    poster: "https://cdn.dribbble.com/uploads/67280/original/52a3643e0ae9a2acae885aea3ef2577a.jpeg?1765393885",
    name: "negi design",
    avatar: "https://cdn.dribbble.com/users/2954749/avatars/normal/75c46a36aa3d88f168ceb513dbd0ffc6.png?1763045752",
    profile: "/AveryMC"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67245/original/a8f6dfd3d1cfc04b3702183c6ec87519.mp4?1765339924",
    poster: "https://cdn.dribbble.com/uploads/67278/original/0cef08a8ee373ca3018cd7c15d52eb71.jpeg?1765393810",
    name: "Damian Skotzke",
    avatar: "https://cdn.dribbble.com/users/116726/avatars/normal/7a9aa8d778caa1475d5757075a01ade8.png?1594021464",
    profile: "/damianskotzke"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67243/original/070de7ebbc5b2d3ac9fbdecadcfa2b42.mp4?1765339892",
    poster: "https://cdn.dribbble.com/uploads/67276/original/70b1ad6f90875567a9c69e7c2ed396ca.jpeg?1765393683",
    name: "Leandro Sosa",
    avatar: "https://cdn.dribbble.com/users/5049071/avatars/normal/58237f63651e4bccd84f2036d95e0c3e.png?1759932211",
    profile: "/leasosa"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67238/original/82228fe85ee27b02514d94f31a7361e6.mp4?1765339805",
    poster: "https://cdn.dribbble.com/uploads/67271/original/e337d2b27dbe8c44f1d343c30a78759c.jpeg?1765393250",
    name: "Phenomenon Studio",
    avatar: "https://cdn.dribbble.com/users/4053754/avatars/normal/55dd34a2285fa77014068c00427eee21.png?1729855991",
    profile: "/phenomenonstudio"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67240/original/bf59b044b5cc033aa485f901803f5a9d.mp4?1765339838",
    poster: "https://cdn.dribbble.com/uploads/67273/original/259ad83e132fb5abfe47237dda256762.jpeg?1765393407",
    name: "QClay",
    avatar: "https://cdn.dribbble.com/users/7142728/avatars/normal/1947d79d3d7042e06db9ca3cd55d93cb.png?1615062154",
    profile: "/qclay"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67236/original/74726306be0d0531ac2025fdc654c2c1.mp4?1765339763",
    poster: "https://cdn.dribbble.com/uploads/67269/original/af0e4267217ffc7f59f0bf807a5b0498.jpeg?1765393123",
    name: "Lea Kona\u0161evsk\u00e1",
    avatar: "https://cdn.dribbble.com/users/10429876/avatars/normal/366d4276fd03be91107865a894700d04.png?1642355761",
    profile: "/Konasevska"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67235/original/027c92561de73b87bd2c96512c068255.mp4?1765339745",
    poster: "https://cdn.dribbble.com/uploads/67268/original/1060512527f15d5a3a1506aac4fe38b8.jpeg?1765393063",
    name: "ThreeDee",
    avatar: "https://cdn.dribbble.com/users/6848313/avatars/normal/0fc82952cfd3b6d1e496259ff75acadf.png?1611172914",
    profile: "/Threedee"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67237/original/d4432dc2031a2679a6ab6258be815c15.mp4?1765339787",
    poster: "https://cdn.dribbble.com/uploads/67270/original/37c34e5a7e2883afa820cf3d4b7490b0.jpeg?1765393208",
    name: "Dmazing",
    avatar: "https://cdn.dribbble.com/users/16100846/avatars/normal/4f9478f9f99048a2f9ac3e9f61a90775.png?1683374189",
    profile: "/dmazing"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67241/original/3f3fe87d80af4ab22ac90ab74967e7fb.mp4?1765339852",
    poster: "https://cdn.dribbble.com/uploads/67274/original/7e31d2782b1b0cfd3bb7ed121d02c16f.jpeg?1765393581",
    name: "Sasha",
    avatar: "https://cdn.dribbble.com/users/1617600/avatars/normal/64dd87cbee0b4c113707222b645d3ff3.png?1770136497",
    profile: "/sashadns"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67242/original/86eb8519223bc78439e85afc24b8ddde.mp4?1765339870",
    poster: "https://cdn.dribbble.com/uploads/67275/original/ad66148586e7d4f282c6a777ed58e8e3.jpeg?1765393628",
    name: "Malvah Studio",
    avatar: "https://cdn.dribbble.com/users/2339830/avatars/normal/32c2b428bed013c1a9881f07ad1231b8.png?1668152671",
    profile: "/MalvahStudio"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67234/original/237b6de01a45c98571b102df8218d03e.mp4?1765339677",
    poster: "https://cdn.dribbble.com/uploads/67267/original/fcbf3c19a7c8cb19cc90c13207fac553.jpeg?1765392850",
    name: "Fivecube",
    avatar: "https://cdn.dribbble.com/users/4675593/avatars/normal/0ccd17207b5275eae86397d5db38f3f5.png?1677170175",
    profile: "/fivecube"
  },
  {
    video: "https://cdn.dribbble.com/uploads/67248/original/8fb5011595aaf9b136acac0058bf587a.mp4?1765340200",
    poster: "https://cdn.dribbble.com/uploads/67272/original/3e72e6ac5db1c47103625778ba8e8d9c.jpeg?1765393288",
    name: "Xin Yan",
    avatar: "https://cdn.dribbble.com/users/3562886/avatars/normal/fa16bfe21929cad65d6f96bcc20b7b61.jpeg?1756129633",
    profile: "/xinyanart"
  }
];

export const PROJECTS = [
  {
    id: 1,
    title: "Eco-Friendly Branding Identity",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47088934/file/bd64375180a896aa7ac5a77ad517dba2.webp?format=webp",
    designer: "Studio Minimal",
    avatar: "https://i.pravatar.cc/150?u=minimal",
    pro: true,
    likes: 342,
    views: "12.4k"
  },
  {
    id: 2,
    title: "Mobile App Dark Mode UI",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47088690/file/b6f508b925e3a786b27ea783fd137ed0.png?format=webp",
    designer: "Alex Rivera",
    avatar: "https://i.pravatar.cc/150?u=alex",
    pro: true,
    likes: 156,
    views: "8.2k"
  },
  {
    id: 3,
    title: "Abstract 3D Illustrations",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47087497/file/9e997d7077134b7f54f8139c8a7df813.png?format=webp",
    designer: "Elena G.",
    avatar: "https://i.pravatar.cc/150?u=elena",
    pro: false,
    likes: 89,
    views: "3.1k"
  },
  {
    id: 4,
    title: "Minimalist SaaS Dashboard",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47089485/file/14b115629a7016ddc176a60be5e405fb.png?format=webp",
    designer: "Vanguard UI",
    avatar: "https://i.pravatar.cc/150?u=vanguard",
    pro: true,
    likes: 210,
    views: "15.7k"
  },
  {
    id: 5,
    title: "Modern Typography Poster",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/45854573/file/70a6cbc104791ba4ae64fcf8ef4d13d5.png?format=webp",
    designer: "Type Foundry",
    avatar: "https://i.pravatar.cc/150?u=type",
    pro: true,
    likes: 178,
    views: "9.5k"
  },
  {
    id: 6,
    title: "E-commerce Product Concept",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/18025563/file/original-8921532f920ced8a0e45d580cba5c49f.png?format=webp",
    designer: "Sarah Chen",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    pro: false,
    likes: 124,
    views: "5.3k"
  },
  {
    id: 7,
    title: "Branding for Tech Startup",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47046970/file/ad8f2af3d408930437f9b04fc57d4075.jpg?format=webp",
    designer: "Pixel Perfect",
    avatar: "https://i.pravatar.cc/150?u=pixel",
    pro: true,
    likes: 290,
    views: "18.1k"
  },
  {
    id: 8,
    title: "Icon Set Design System",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47077939/file/c31976101d93d5c63b144396b04c9990.png?format=webp",
    designer: "Design Lab",
    avatar: "https://i.pravatar.cc/150?u=lab",
    pro: true,
    likes: 145,
    views: "7.4k"
  },
  {
    id: 9,
    title: "Geometric Pattern Art",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47087910/file/1df269ea8a695514d2cd0e5237f5ccc2.jpg?format=webp",
    designer: "Artisan Co.",
    avatar: "https://i.pravatar.cc/150?u=artisan",
    pro: false,
    likes: 67,
    views: "2.8k"
  },
  {
    id: 10,
    title: "Landscape Illustration Series",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/46959040/file/ef944b80a46d4e460140df9d47855dcd.jpg?format=webp",
    designer: "Nature Graphix",
    avatar: "https://i.pravatar.cc/150?u=nature",
    pro: true,
    likes: 198,
    views: "11.2k"
  },
  {
    id: 11,
    title: "Editorial Layout Design",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47088033/file/9932aec0da3e4a64b24c2dc9887614f0.jpg?crop=0x0-1600x1200",
    designer: "Marcus Aurelius",
    avatar: "https://i.pravatar.cc/150?u=marcus",
    pro: true,
    likes: 231,
    views: "14.5k"
  },
  {
    id: 12,
    title: "Fintech App Interface",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47090059/file/6b0abe6843375e5f1e01a2873cb1c774.png?format=webp",
    designer: "Coin UI",
    avatar: "https://i.pravatar.cc/150?u=coin",
    pro: true,
    likes: 164,
    views: "9.8k"
  },
  {
    id: 13,
    title: "Retro Branding Style",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47088266/file/71c58fb40411899e15eec50a0a287469.jpg?format=webp",
    designer: "Vintage vibes",
    avatar: "https://i.pravatar.cc/150?u=vintage",
    pro: false,
    likes: 112,
    views: "4.9k"
  },
  {
    id: 14,
    title: "3D Character Modeling",
    type: "image",
    image: "https://cdn.dribbble.com/userupload/47091246/file/fd96e896284b711d182bbc7b34b113a4.png?format=webp&resize=1000x750&vertical=center",
    designer: "Creature Lab",
    avatar: "https://i.pravatar.cc/150?u=creature",
    pro: true,
    likes: 287,
    views: "19.3k"
  }
];

export const CATEGORIES = [
  "Discover",
  "Animation",
  "Branding",
  "Illustration",
  "Mobile",
  "Print",
  "Product Design",
  "Typography",
  "Web Design"
];

