// All chapter content. New albums go first. Paths are relative to public/.
export const events = [
  { name: "Metron", images: ["/events/metron-bg.webp", "/events/metron-bg-mobile.webp"] },
  { name: "Badlav", images: ["/events/badlav-bg.webp", "/events/badlav-bg-mobile.webp"] },
  { name: "Cybersearch", images: ["/events/cyber-bg.webp", "/events/cyber-bg-mobile.webp"] },
];
export const currentYear = 2026;
export const brand = {
  name: "Coding Ninjas",
  chapter: "KIIT Chapter",
  campus: "KIIT University",
  location: "Bhubaneswar, Odisha, India",
  url: "https://www.cnkiit.in",
  logo: "/brand/logoLight.webp",
  backdrop: "/hero/carbon.webp",
  ninja: "/hero/vermilion.webp",
  stride: "/hero/stride.webp",
  timeZone: "Asia/Kolkata",
  timeLabel: "IST",
  banner: "/hero/shinobi.webp",
  description:
    "Meet the students behind Coding Ninjas KIIT Chapter in Bhubaneswar. Explore events, project teams and recruitment.",
};
export const fullName = brand.name + " " + brand.chapter;
export const instagramHandle = "cnkiit";
export const email = "cnkiit@gmail.com";
export const instagram = "https://www.instagram.com/" + instagramHandle + "/";
export const linkedin = "https://www.linkedin.com/company/coding-ninjas-kiit/";
// Public content, routing and SEO live here. Components only decide how to display it.
export const autoplayMs = 5000;
export const featuredEventCount = 3;
export const mentor = {
  name: "Dr. Chittaranjan Pradhan",
  role: "Faculty mentor",
  image: "/people/chittaranjan.webp",
  position: "Associate Professor, School of Computer Engineering, KIIT",
  bio: "His research spans information security, image processing, machine learning and multimedia systems.",
  profile: "https://cse.kiit.ac.in/profiles/chittaranjan-pradhan/",
};
export const pages = {
  home: {
    path: "/",
    title: "Home",
    label: "Inside the chapter",
    heading: ["Code with", "people."],
  },
  about: {
    path: "/about",
    title: "About",
    label: "About the chapter",
    heading: ["Learn by", "doing."],
    description:
      "How Coding Ninjas KIIT Chapter learns together, builds projects, and runs student events.",
  },
  events: {
    path: "/events",
    title: "Events",
    label: "Archive",
    heading: ["Chapter", "events."],
    description:
      "Explore photos and artwork from Coding Ninjas KIIT Chapter events at KIIT University in Bhubaneswar.",
  },
  members: {
    path: "/members",
    title: "Members",
    label: "Member directory",
    heading: ["Our", "people."],
    description: "Meet the chapter’s faculty mentor, student leadership and domain teams at KIIT.",
  },
  contact: {
    path: "/contact",
    title: "Contact",
    label: "Contact us",
    heading: ["Get in", "touch."],
    description:
      "Contact Coding Ninjas KIIT Chapter for event questions, collaborations, and membership.",
  },
  join: {
    path: "/join",
    title: "Join us",
    label: "Recruitment",
    heading: ["Become a", "ninja."],
    description: "Find recruitment updates and explore teams at Coding Ninjas KIIT Chapter.",
  },
};
export const navigation = Object.values(pages)
  .filter((page) => page !== pages.join)
  .map(({ path, title }) => [path, title]);

export const recruitment = {
  description:
    "Applications for the " +
    currentYear +
    " team have closed. Follow the chapter for the next recruitment announcement and application link.",
  label: "Recruitment updates",
  url: instagram,
  photo: "/events/event1.webp",
};
export const copy = {
  domainLabel: "Domains",
  domainHeading: ["Our", "domains."],
  meetTeam: "Meet the team",
  faqLabel: "FAQ",
  faqHeading: ["Questions", "?"],
  leadership: "Leadership",
  domains: "Our domains",
  domainHint: "Select a spine, then open the cover to meet the team.",
  introPending: "Introduction coming soon.",
  submitBio: "Email my bio to the chapter",
  memberBioHeading: "In my own words",
  chapterLink: "More about us",
  allEvents: "All events",
  eventsHeading: ["Our", "events."],
  highlights: "Chapter highlights",
  explore: "Explore events",
  pickTeam: "Pick a team to meet its leads and members.",
  recruitmentHeading: ["Find your", "team."],
  recruitmentLabel: "Join the chapter",
  joinLink: "How to join",
  joinTeams: "Explore teams",
  mentorLink: "Faculty profile",
  home: "At KIIT, we build apps, train models and race the clock in coding contests. Bring a bug you’re stuck on or a prototype you want to try. Find someone to build it with.",
  about:
    "Coding Ninjas KIIT Chapter is a student-led technology community at KIIT University in Bhubaneswar. We bring students from different disciplines together to build software and learn from each other.",
  contact:
    "Have a question about recruitment, an idea for a workshop, or a collaboration in mind? Reach the chapter team here.",
};
export const shots = [
  ["/events/slide2.webp", "Chapter members gathered around a laptop"],
  ["/events/slide3.webp", "A mentor helping a student during a workshop"],
  ["/events/slide1.webp", "Chapter volunteers in a KIIT classroom"],
  ["/events/event1.webp", "Students posing for a group photo on campus"],
];
export const questions = [
  [
    "Who can join the chapter?",
    "Any KIIT student can apply during recruitment. You can contribute through coding, design, communications, or event operations.",
  ],
  [
    "Do I need coding experience?",
    "Beginners are welcome. Workshops and peer sessions give you a place to start, and several teams focus on creative and organisational work.",
  ],
  [
    "What happens at chapter events?",
    "We run coding contests, hands-on workshops, tech talks, and multi-day challenges.",
    "Browse the archive",
    pages.events.path,
  ],
  [
    "How do I hear about the next intake?",
    "Follow the chapter on Instagram for recruitment announcements.",
    "@" + instagramHandle,
    instagram,
  ],
];

// A year has a list of leadership cards and a separate shelf of domain books.
export const rosters = {
  2025: {
    leadership: [
      {
        name: "Ayush Srivastava",
        role: "President",
        image: "/2025/ayush_shrivastava.webp",
        bio: "",
        social: {},
      },
      {
        name: "Rahul Lenka",
        role: "Vice President",
        image: "/2025/rahul_lenka.webp",
        bio: "",
        social: {
          instagram: "https://www.instagram.com/rahulllll.8",
          linkedin: "https://www.linkedin.com/in/rahul-lenka-3b7018238/",
        },
      },
    ],
    domains: [
      {
        title: "Web Development",
        icon: "FaCode",
        description: "Build interfaces, APIs, and full-stack applications.",
        members: [
          {
            name: "Ojanshu Pati Tripathi",
            role: "Lead",
            image: "/2025/WEB_Ojanshu_Pati_Tripathi.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/0janshu/",
              linkedin: "https://www.linkedin.com/in/ojanshu-pati-tripathi/",
              github: "https://github.com/ojanshu",
            },
          },
          {
            name: "Soumyadip Maity",
            role: "Member",
            image: "/2025/WEB_Soumyadip.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/smilingsoumya1/",
              linkedin: "https://www.linkedin.com/in/soumyadip-maity-a77b41282/",
              github: "https://github.com/Soumyadipmaity1",
            },
          },
          {
            name: "Aayush",
            role: "Member",
            image: "/2025/WEB_Ayush.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ig._aayush/",
              linkedin: "https://www.linkedin.com/in/aayushj19",
              github: "https://github.com/aayushj19/",
            },
          },
          {
            name: "Sanskar Singh",
            role: "Member",
            image: "/2025/WEB_Sanskar_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/mesanskarsingh/",
              linkedin: "https://www.linkedin.com/in/mesanskarsingh/",
              github: "https://github.com/MeSanskarSingh",
            },
          },
          {
            name: "Eshita Kapat",
            role: "Member",
            image: "/2025/WEB_Eshita_Kapat.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/eshita-kapat",
              github: "https://github.com/eshitakapat",
            },
          },
          {
            name: "Rahul Ghosh",
            role: "Member",
            image: "/2025/WEB_Rahul_Ghosh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/gili_gili_6u",
              linkedin: "https://www.linkedin.com/in/rahul-ghosh-b0b660254",
            },
          },
          {
            name: "Kaushik Verma",
            role: "Member",
            image: "/2025/WEB_Kaushik_Verma.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/kaushikverma.me",
              linkedin: "https://www.linkedin.com/in/kaushikverma",
              github: "https://github.com/kaushik-2318/",
            },
          },
          {
            name: "Archi Shaw",
            role: "Member",
            image: "/2025/WEB_Archi_Shaw.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/archi-shaw-279a34277",
            },
          },
          {
            name: "Yash Raj Singh",
            role: "Member",
            image: "/2025/WEB_Yash_Raj_Singh.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/yash-raj-singh-b48756256/",
            },
          },
        ],
      },
      {
        title: "AI / Machine Learning",
        icon: "FaRobot",
        description: "Work with datasets, train models, and test predictions.",
        members: [
          {
            name: "Keshav Dudani",
            role: "Lead",
            image: "/2025/ML_Keshav_Dudani.webp",
            bio: "",
            social: {},
          },
          {
            name: "Akshat Gupta",
            role: "Member",
            image: "/2025/ML_Akshat_Gupta.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/akshatgupta105/",
              github: "https://github.com/Akshat19Ak",
            },
          },
          {
            name: "Arpita Aparna Sahay",
            role: "Member",
            image: "/2025/ML_Arpita_Aparna_Sahay.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/arpita-aparna-125b60305/",
              github: "https://github.com/aashi411",
            },
          },
          {
            name: "Gyan Prakash",
            role: "Member",
            image: "/2025/ML_Gyan_Prakash.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/gyan-prakash-7bb196262",
              github: "https://github.com/Gyanprakash136",
            },
          },
          {
            name: "Ishan Chowdhury",
            role: "Member",
            image: "/2025/ML_Ishan_Chowdhury.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/ishan-chowdhury-",
              github: "https://github.com/ishan-chowdhury",
            },
          },
          {
            name: "Ishwar Patra",
            role: "Member",
            image: "/2025/ML_Ishwar_Patra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/iswar_knows",
              linkedin: "https://www.linkedin.com/in/iswar-patra-95650a336",
              github: "https://github.com/Ishwarpatra/",
            },
          },
          {
            name: "Nikita Nayak",
            role: "Member",
            image: "/2025/ML_Nikita Nayak.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/nikita-nayak-4b46b8261",
              github: "https://github.com/nayakiniki",
            },
          },
          {
            name: "Prerit Arya",
            role: "Member",
            image: "/2025/ML_Prerit Arya.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/prerit_arya_",
              linkedin: "https://www.linkedin.com/in/prerit-arya-86a57427a",
            },
          },
          {
            name: "Suprovo Mallick",
            role: "Member",
            image: "/2025/ML_Suprovo_Mallick.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/suprovo-mallick-abb582287",
              github: "https://github.com/DYNOSuprovo",
            },
          },
        ],
      },
      {
        title: "Mobile Development",
        icon: "FaMobileScreen",
        description: "",
        members: [
          {
            name: "Kartavya",
            role: "Lead",
            image: null,
            bio: "",
            social: {},
          },
          {
            name: "Mihir Raj",
            role: "Member",
            image: "/2025/APP_Mihir_Raj.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_mihir.h/",
              linkedin: "https://www.linkedin.com/in/raj-mihir/",
            },
          },
          {
            name: "Ritam Patra",
            role: "Member",
            image: "/2025/APP_Ritam_Patra.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/ritam-patra/",
              github: "https://github.com/RitamPatra",
            },
          },
          {
            name: "Vivek Fatwani",
            role: "Member",
            image: "/2025/APP_Vivek_Fatwani.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/vivekforsure_",
              linkedin: "https://www.linkedin.com/in/vivek-fatwani",
            },
          },
        ],
      },
      {
        title: "Cybersecurity",
        icon: "FaShieldHalved",
        description: "Study how to keep software, networks, and data safe.",
        members: [
          {
            name: "Adwika Sarraf",
            role: "Lead",
            image: "/2025/CYBER_Adwika_Sarraf.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/adwika-sarraf-b8893326b/",
            },
          },
          {
            name: "Ananya Panda",
            role: "Member",
            image: "/2025/CYBER_Ananya_Panda.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/ananya-panda-5434b8357",
              github: "https://github.com/Ananyaaa31",
            },
          },
          {
            name: "Arghya Bose",
            role: "Member",
            image: "/2025/CYBER_Arghya_Bose.webp",
            bio: "",
            social: {},
          },
          {
            name: "Arin Srivastava",
            role: "Member",
            image: "/2025/CYBER_Arin_Srivastava.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_arrinnn._",
              linkedin: "https://www.linkedin.com/in/arin-srivastava-672947309",
            },
          },
          {
            name: "Ishan Gupta",
            role: "Member",
            image: "/2025/CYBER_Ishan_Gupta.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ishangupta294/",
              linkedin: "https://www.linkedin.com/in/ishan-gupta-962a07285/",
              github: "https://github.com/CoderIshanGupta",
            },
          },
          {
            name: "Srikanth J",
            role: "Member",
            image: "/2025/CYBER_Srikanth_J.webp",
            bio: "",
            social: {},
          },
        ],
      },
      {
        title: "Design & Branding",
        icon: "FaPaintbrush",
        description: "Shape the chapter’s visual identity, from posters to product interfaces.",
        members: [
          {
            name: "Krrish Chopra",
            role: "Lead",
            image: "/2025/DESIGN_Krrish_Chopra.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/krrishchopra7",
              github: "https://github.com/krrishchopra7",
            },
          },
          {
            name: "Anusuya Srivastava",
            role: "Member",
            image: "/2025/DESIGN_Anusuya_Srivastava.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/anusuyyyaa/",
              linkedin: "https://www.linkedin.com/in/anusuyasrivastava",
              github: "https://github.com/anusuyasri",
            },
          },
          {
            name: "Ashwika Srivastava",
            role: "Member",
            image: "/2025/DESIGN_Ashwika_Srivastava.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/srivastavaashwika",
              github: "https://github.com/srivastavashwika",
            },
          },
          {
            name: "Rupali Pasa",
            role: "Member",
            image: "/2025/DESIGN_Rupali_Pasa.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/rupalipasa/",
              linkedin: "https://www.linkedin.com/in/rupali-pasa-118a44365",
            },
          },
          {
            name: "Sahithi Jalaparti",
            role: "Member",
            image: "/2025/DESIGN_Sahithi_Jalaparti.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/itss_sahithii/",
              linkedin: "https://www.linkedin.com/in/sahithi-jalaparti-a7a331214/",
            },
          },
        ],
      },
      {
        title: "Competitive Programming",
        icon: "FaTerminal",
        description: "Practise algorithms, discuss solutions, and compete against the clock.",
        members: [
          {
            name: "Ayush Suman",
            role: "Lead",
            image: "/2025/CP_Ayush_Suman.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/ayushsuman001",
              github: "https://github.com/ayushsuman001",
            },
          },
          {
            name: "Aditya Roy",
            role: "Member",
            image: "/2025/CP_Aditya_Roy.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/aditya-roy18",
              github: "https://github.com/Adityaroy000",
            },
          },
          {
            name: "Arka Routh",
            role: "Member",
            image: "/2025/CP_Arka_Routh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/arka_routh",
              linkedin: "https://www.linkedin.com/in/arka-routh-6b9aba343",
            },
          },
          {
            name: "Arya Roy",
            role: "Member",
            image: "/2025/CP_Arya_Roy.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/arya-roy-06a608285/",
              github: "https://github.com/AryaRoy2005",
            },
          },
          {
            name: "Avni Anand",
            role: "Member",
            image: "/2025/CP_Avni_Anand.webp",
            bio: "",
            social: {},
          },
          {
            name: "Gorangi Malik",
            role: "Member",
            image: "/2025/CP_Gorangi_Malik.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/gorangi-malik-bb3229322/",
              github: "https://github.com/Gorangi143",
            },
          },
          {
            name: "Kshitij Kumar",
            role: "Member",
            image: "/2025/CP_Kshitij_Kumar.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/kshitij-kumar04/",
              github: "https://github.com/Kshitij1224",
            },
          },
          {
            name: "Mohammad Zeeshan Ahmad",
            role: "Member",
            image: "/2025/CP_Mohammad_Zeeshan_Ahmad.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/mohammadzeeshanahmad-/",
              github: "https://github.com/zee10524",
            },
          },
          {
            name: "Saanket Mondal",
            role: "Member",
            image: "/2025/CP_Saanket_Mondal.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/mondalsaanket",
            },
          },
          {
            name: "Shubham Kumar",
            role: "Member",
            image: "/2025/CP_Shubham_Kumar.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_.shubh.u_/",
              linkedin: "https://www.linkedin.com/in/shubham-kumar-177060345/",
            },
          },
          {
            name: "Sourav Paul",
            role: "Member",
            image: "/2025/CP_Sourav_Paul.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/souravvvvv_4",
              linkedin: "https://www.linkedin.com/in/sourav-paul-64156b278",
            },
          },
        ],
      },
      {
        title: "Cloud Computing",
        icon: "FaCloud",
        description: "",
        members: [
          {
            name: "Ankush Saini",
            role: "Lead",
            image: null,
            bio: "",
            social: {},
          },
          {
            name: "Ritwik Rish Raj",
            role: "Member",
            image: "/2025/CLOUD_Ritwik_Rish_Raj.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/ritwik-rish-raj-4880a8322/",
              github: "https://github.com/RitwikRishRaj",
            },
          },
          {
            name: "Sourish Dey",
            role: "Member",
            image: "/2025/CLOUD_Sourish_Dey.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/sourish_dey_/",
              linkedin: "https://www.linkedin.com/in/sourish-dey-20b170206",
            },
          },
        ],
      },
      {
        title: "Marketing & PR",
        icon: "FaBullhorn",
        description: "",
        members: [
          {
            name: "Ayush Lohia",
            role: "Lead",
            image: "/2025/MARKETING_Ayush_Lohia.webp",
            bio: "",
            social: {
              linkedin: "https://linkedin.com/in/ayushlohia15704/",
              github: "https://github.com/arMOULD560",
            },
          },
          {
            name: "Akshat Singh",
            role: "Member",
            image: "/2025/MARKETING_Akshat_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/akshat_6353/",
              linkedin: "https://www.linkedin.com/in/akshat-singh-65b190320",
            },
          },
          {
            name: "Mayank Malik",
            role: "Member",
            image: "/2025/MARKETING_Mayank_Malik.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/mayank.19__",
              linkedin: "https://linkedin.com/in/mayankmalik3009",
            },
          },
          {
            name: "Ritesh Kumar Singh",
            role: "Member",
            image: "/2025/MARKETING_Ritesh_Kumar_Singh.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/ritesh-kumar-singh-2228b031b",
            },
          },
          {
            name: "Riya Rastogi",
            role: "Member",
            image: "/2025/MARKETING_Riya_Rastogi.webp",
            bio: "",
            social: {},
          },
          {
            name: "Sanket Kumar Gupta",
            role: "Member",
            image: "/2025/MARKETING_Sanket_Kumar_Gupta.webp",
            bio: "",
            social: {},
          },
        ],
      },
      {
        title: "Administration",
        icon: "FaUserShield",
        description: "Coordinate venues, schedules, volunteers, and event logistics.",
        members: [
          {
            name: "Shubham Agarwal",
            role: "Lead",
            image: "/2025/ADMIN_Shubham_Agarwal.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/shubham2.303",
              linkedin: "https://www.linkedin.com/in/sagarwal95",
              github: "https://github.com/ShubhamGoodBoy",
            },
          },
          {
            name: "Navprabhat Mishra",
            role: "Member",
            image: "/2025/ADMIN_Navprabhat_Mishra.webp",
            bio: "",
            social: {},
          },
          {
            name: "Ronit Chandra",
            role: "Member",
            image: "/2025/ADMIN_Ronit_Chandra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ronith.chandra",
              linkedin: "https://www.linkedin.com/in/ronith-chandra-2016a2283",
            },
          },
        ],
      },
      {
        title: "Content Writing",
        icon: "FaPenNib",
        description: "",
        members: [
          {
            name: "Arghajit Acharjee",
            role: "Lead",
            image: "/2025/CONTENT_Arghajit_Acharjee.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/arghajitacharya/",
              linkedin: "https://www.linkedin.com/in/arghajitacharya/",
            },
          },
          {
            name: "Pushpita Ghosh",
            role: "Member",
            image: "/2025/CONTENT_Pushpita_Ghosh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/virtue_in_velvet",
              linkedin: "https://www.linkedin.com/in/pushpita-ghosh-0394762aa",
            },
          },
          {
            name: "Swayam Gupta",
            role: "Member",
            image: "/2025/CONTENT_Swayam_Gupta.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/swayam-gupta-a62b66329/",
              github: "https://github.com/GSWAYAM9",
            },
          },
        ],
      },
    ],
  },
  2026: {
    leadership: [
      {
        name: "Navprabhat Mishra",
        role: "President",
        image: "/2026/Navprabhat_Mishra.webp",
        bio: "",
        social: {},
      },
      {
        name: "Shubham Agarwal",
        role: "Head of Operations",
        image: "/2026/Shubham_Agarwal.webp",
        bio: "",
        social: {
          instagram: "https://www.instagram.com/shubham2.303",
          linkedin: "https://www.linkedin.com/in/sagarwal95",
          github: "https://github.com/ShubhamGoodBoy",
        },
      },
      {
        name: "Ishan Gupta",
        role: "Head of Technology",
        image: "/2026/CYBER_Ishan_Gupta.webp",
        bio: "",
        social: {
          instagram: "https://www.instagram.com/ishangupta294/",
          linkedin: "https://www.linkedin.com/in/ishan-gupta-962a07285/",
          github: "https://github.com/CoderIshanGupta",
        },
      },
      {
        name: "Nikita Nayak",
        role: "Head of Technology",
        image: "/2026/ML_Nikita_Nayak.webp",
        bio: "",
        social: {
          linkedin: "https://www.linkedin.com/in/nikita-nayak-4b46b8261",
          github: "https://github.com/nayakiniki",
        },
      },
      {
        name: "Krrish Chopra",
        role: "Head of Creative",
        image: "/2026/DESIGN_Krrish_Chopra.webp",
        bio: "",
        social: {
          linkedin: "https://www.linkedin.com/in/krrishchopra7",
          github: "https://github.com/krrishchopra7",
        },
      },
    ],
    domains: [
      {
        title: "Web Development",
        icon: "FaCode",
        description: "Build interfaces, APIs, and full-stack applications.",
        members: [
          {
            name: "Eshita Kapat",
            role: "Lead",
            image: "/2026/WEB_Eshita_Kapat.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/eshita-kapat",
              github: "https://github.com/eshitakapat",
            },
          },
          {
            name: "Sanskar Singh",
            role: "Co-lead",
            image: "/2026/WEB_Sanskar_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/mesanskarsingh/",
              linkedin: "https://www.linkedin.com/in/mesanskarsingh/",
              github: "https://github.com/MeSanskarSingh",
            },
          },
          {
            name: "Shrey Pandey",
            role: "Member",
            image: "/2026/WEB_Shrey_Pandey.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/shreyyyyy.23",
              linkedin: "https://www.linkedin.com/in/shrey-pandey23",
              github: "https://github.com/CoderFish1",
            },
          },
          {
            name: "Soham Lodh",
            role: "Member",
            image: "/2026/WEB_Soham_Lodh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/soham__lodh",
              linkedin: "https://www.linkedin.com/in/soham-lodh/",
              github: "https://github.com/Soham-Lodh",
            },
          },
          {
            name: "Rudraksh Sinha",
            role: "Member",
            image: "/2026/WEB_Rudraksh_Sinha.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/rudraksh_sinha",
              linkedin: "https://www.linkedin.com/in/rudraksh-sinha",
              github: "https://github.com/rudraksh-sinha",
            },
          },
          {
            name: "Jagadish Mohanty",
            role: "Member",
            image: "/2026/WEB_Jagadish_Mohanty.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/JagTheFriend12",
              linkedin: "https://www.linkedin.com/in/JagTheFriend/",
              github: "https://github.com/JagTheFriend",
            },
          },
          {
            name: "Sanchita Gupta",
            role: "Member",
            image: "/2026/WEB_Sanchita_Gupta.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/sanchita.07",
              linkedin: "https://www.linkedin.com/in/sanchitagupta7",
              github: "https://github.com/SanchitaGupta7",
            },
          },
          {
            name: "Mohit Agarwal",
            role: "Member",
            image: "/2026/WEB_Mohit_Agarwal.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/mohitagarwal.04",
              linkedin: "https://www.linkedin.com/in/agarwalmohit11/",
              github: "https://github.com/mohitagarwal11",
            },
          },
          {
            name: "Asmit Sahu",
            role: "Member",
            image: "/2026/WEB_Asmit_Sahu.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/asmitsahu01",
              github: "https://github.com/asmit759",
            },
          },
          {
            name: "Omm Tripathi",
            role: "Member",
            image: "/2026/WEB_Omm_Tripathi.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/nomalphonse",
              linkedin: "https://www.linkedin.com/in/omm-tripathi-090762365/",
              github: "https://github.com/MhoOmm",
            },
          },
          {
            name: "Ankit Kumar Pandey",
            role: "Member",
            image: "/2026/WEB_Ankit_Kumar_Pandey.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ankitp.andey",
              linkedin: "https://www.linkedin.com/in/ankitpandey5776",
              github: "https://github.com/ankitpandey5776",
            },
          },
          {
            name: "Pratik Halder",
            role: "Member",
            image: "/2026/WEB_Pratik_Halder.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/pro__trick",
              linkedin: "https://www.linkedin.com/in/pratik-halder-891699359/",
              github: "https://github.com/Protrick",
            },
          },
          {
            name: "Shourya Singh",
            role: "Member",
            image: "/2026/WEB_Shourya_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/shourya._.singh7812",
              linkedin: "https://www.linkedin.com/in/shourya-singh-519441321",
              github: "https://github.com/shouryasingh154-sketch",
            },
          },
          {
            name: "Aditya Bhakat",
            role: "Member",
            image: "/2026/WEB_Aditya_Bhakat.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/adityabhakatt",
              linkedin: "https://www.linkedin.com/in/aditya-bhakat-769469325",
              github: "https://github.com/bhakataditya6-blip",
            },
          },
          {
            name: "Aadarsh Chandra",
            role: "Member",
            image: "/2026/WEB_Aadarsh_Chandra.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/aadarsh-chandra-646548367/",
              github: "https://github.com/Aadrxh",
            },
          },
          {
            name: "Awani Rashmi",
            role: "Member",
            image: "/2026/WEB_Awani_Rashmi.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/awanirashmi.26",
              linkedin: "https://www.linkedin.com/in/awani-rashmi-031463320",
              github: "https://github.com/awani2604",
            },
          },
          {
            name: "Sudiksha Mahapatra",
            role: "Member",
            image: "/2026/WEB_Sudiksha_Mahapatra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_skies.in.bloom_",
              linkedin: "https://www.linkedin.com/in/sudiksha-mahapatra-128581378",
              github: "https://github.com/sudikshamahapatra",
            },
          },
          {
            name: "Shreyanshi Singh",
            role: "Member",
            image: "/2026/WEB_Shreyanshi_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/rishetakesthelead",
              linkedin: "https://www.linkedin.com/in/shreyanshi-singh-3324a8271",
              github: "https://github.com/ctrl-Nix",
            },
          },
          {
            name: "Aashish Raj",
            role: "Member",
            image: "/2026/WEB_Aashish_Raj.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/aashishraj01",
              github: "https://github.com/Lazyaashish",
            },
          },
        ],
      },
      {
        title: "AI / Machine Learning",
        icon: "FaRobot",
        description: "Work with datasets, train models, and test predictions.",
        members: [
          {
            name: "Nikita Nayak",
            role: "Lead",
            image: "/2026/ML_Nikita_Nayak.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/nikita-nayak-4b46b8261",
              github: "https://github.com/nayakiniki",
            },
          },
          {
            name: "Akshat Gupta",
            role: "Member",
            image: "/2026/ML_Akshat_Gupta.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/akshatg_01",
              linkedin: "https://www.linkedin.com/in/akshatgupta105/",
              github: "https://github.com/Akshat19Ak",
            },
          },
          {
            name: "Sourish Dey",
            role: "Member",
            image: "/2026/ML_Sourish_Dey.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/sourish_dey_/",
              linkedin: "https://www.linkedin.com/in/sourish-dey-20b170206/",
              github: "https://github.com/sourishdey2005",
            },
          },
          {
            name: "Swastika Khatua",
            role: "Member",
            image: "/2026/ML_Swastika_Khatua.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/sw.astika6678",
              linkedin: "https://www.linkedin.com/in/swastikakhatua/",
              github: "https://github.com/Swastika-prog",
            },
          },
          {
            name: "Gyan Prakash",
            role: "Member",
            image: "/2026/ML_Gyan_Prakash.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/gyan_prakash_05",
              linkedin: "https://www.linkedin.com/in/gyan-prakash-7bb196262",
              github: "https://github.com/Gyanprakash136",
            },
          },
          {
            name: "Nirbhay Bawankule",
            role: "Member",
            image: "/2026/ML_Nirbhay_Bawankule.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/nirbhay_bawankule",
              linkedin: "https://www.linkedin.com/in/nirbhay-bawankule",
              github: "https://github.com/NirbhayBawankule",
            },
          },
          {
            name: "Sougata Kundu",
            role: "Member",
            image: "/2026/ML_Sougata_Kundu.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/dx_sougata",
              linkedin: "https://www.linkedin.com/in/dxsougata",
              github: "https://github.com/dxsougata",
            },
          },
          {
            name: "Ritwik Rish Raj",
            role: "Member",
            image: "/2026/ML_Ritwik_Rish_Raj.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/ritwik-rish-raj-4880a8322/",
              github: "https://github.com/RitwikRishRaj",
            },
          },
          {
            name: "Arpita Aparna Sahay",
            role: "Member",
            image: "/2026/ML_Arpita_Aparna_Sahay.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/arpita_aparna04",
              linkedin: "https://www.linkedin.com/in/arpita-aparna-sahay-125b60305/",
              github: "https://github.com/aashi411",
            },
          },
          {
            name: "Ayush Kumar Kandhway",
            role: "Member",
            image: "/2026/ML_Ayush_Kumar_Kandhway.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ayush.kandhway_",
              linkedin: "https://www.linkedin.com/in/ayush-kandhway-7857a6319",
              github: "https://github.com/AyushKandhway",
            },
          },
          {
            name: "Epari Satya Sundar Patra",
            role: "Member",
            image: "/2026/ML_Epari_Satya_Sundar_Patra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/satya319._",
              linkedin: "https://www.linkedin.com/in/epari-satya-sundar-patra-170a76376",
              github: "https://github.com/satya-2810",
            },
          },
          {
            name: "Vansh Goel",
            role: "Member",
            image: "/2026/ML_Vansh_Goel.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/vansh__goel_/",
              linkedin: "https://www.linkedin.com/in/vansh-goel-06a7401ab",
              github: "https://github.com/Vanshgoe",
            },
          },
          {
            name: "Krish Agrawal",
            role: "Member",
            image: "/2026/ML_Krish_Agrawal.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/krish_agrawal04",
              linkedin: "https://www.linkedin.com/in/krish-agrawal-4148b221b",
              github: "https://github.com/Krishagrawal04",
            },
          },
          {
            name: "Aritra Das",
            role: "Member",
            image: "/2026/ML_Aritra_Das.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_aritra.__",
              linkedin: "https://linkedin.com/in/aritra-das26",
              github: "https://github.com/AritraHere",
            },
          },
          {
            name: "Iswar Patra",
            role: "Member",
            image: "/2026/ML_Iswar_Patra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/iswar_knows",
              linkedin: "https://www.linkedin.com/in/iswar-patra-95650a336",
              github: "https://github.com/Ishwarpatra",
            },
          },
          {
            name: "Aastha Srivastava",
            role: "Member",
            image: "/2026/ML_Aastha_Srivastava.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/aasthaaaaaa16",
              linkedin: "https://www.linkedin.com/in/aastha-srivastava-506ba237b",
              github: "https://github.com/KiitGIT2025",
            },
          },
          {
            name: "Arya Mondal",
            role: "Member",
            image: "/2026/ML_Arya_Mondal.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/spy_broker",
              linkedin: "https://www.linkedin.com/in/arya-mondal-ba3429327",
              github: "https://github.com/SpyBroker",
            },
          },
          {
            name: "Md Azhaan Imam",
            role: "Member",
            image: "/2026/ML_Md_Azhaan_Imam.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/azhaan7456",
              linkedin: "https://www.linkedin.com/in/md-azhaan-imam-102b26365",
              github: "https://github.com/zack864",
            },
          },
          {
            name: "Pranjal Kumar",
            role: "Member",
            image: "/2026/ML_Pranjal_Kumar.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/pranjal._.kumar_",
              linkedin: "https://www.linkedin.com/in/pranjal-kumar0903",
              github: "https://github.com/Pranjal0Kumar",
            },
          },
          {
            name: "Ayan Biswas",
            role: "Member",
            image: "/2026/ML_Ayan_Biswas.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ayan_biswas_123",
              linkedin: "https://www.linkedin.com/in/ayan-biswas-929082322",
              github: "https://github.com/AyanBis",
            },
          },
          {
            name: "Soubhan Mahato",
            role: "Member",
            image: "/2026/ML_Soubhan_Mahato.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_ssup.rick_",
              linkedin: "https://www.linkedin.com/in/soubhan-mahato-0619a3374/",
              github: "https://github.com/soubhanmahato",
            },
          },
        ],
      },
      {
        title: "App Development",
        icon: "FaMobileScreen",
        description: "Turn ideas into mobile apps and test them on real devices.",
        members: [
          {
            name: "Ishan Gupta",
            role: "Lead",
            image: "/2026/CYBER_Ishan_Gupta.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ishangupta294/",
              linkedin: "https://www.linkedin.com/in/ishan-gupta-962a07285/",
              github: "https://github.com/CoderIshanGupta",
            },
          },
          {
            name: "Mihir Raj",
            role: "Member",
            image: "/2026/APP_Mihir_Raj.webp",
            bio: "",
            social: {
              instagram: "https://instagram.com/_mihir.h",
              linkedin: "https://www.linkedin.com/in/mihirrajw",
              github: "https://github.com/mihirrajwow",
            },
          },
          {
            name: "Adarsh Yadav",
            role: "Member",
            image: "/2026/APP_Adarsh_Yadav.webp",
            bio: "",
            social: {
              instagram: "https://instagram.com/adarshyadav.45",
              linkedin: "https://www.linkedin.com/in/adarsh-yadav-534b9a369",
              github: "https://github.com/ayutkarsh45-afk",
            },
          },
          {
            name: "Chayan Pati",
            role: "Member",
            image: "/2026/APP_Chayan_Pati.webp",
            bio: "",
            social: {
              instagram: "https://instagram.com/cha.ya.n",
              linkedin: "https://www.linkedin.com/in/chayanpati005",
              github: "https://github.com/Chayan-25",
            },
          },
          {
            name: "Raghav Sinha",
            role: "Member",
            image: "/2026/APP_Raghav_Sinha.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/rghv._.s07",
              linkedin: "https://www.linkedin.com/in/raghav-sinha-8368a0305",
              github: "https://github.com/Ragh2007",
            },
          },
          {
            name: "Nikhil Singh Dhapola",
            role: "Member",
            image: "/2026/APP_Nikhil_Singh_Dhapola.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/coco_banana011/",
              linkedin: "https://www.linkedin.com/in/nikhil-dhapola-55550731a",
              github: "https://github.com/nikhilnubie",
            },
          },
          {
            name: "Shibashish Panda",
            role: "Member",
            image: "/2026/APP_Shibashish_Panda.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/shibashish____",
              linkedin: "https://www.linkedin.com/in/shibashish-panda-a75624313",
            },
          },
          {
            name: "Amulya Aryan",
            role: "Member",
            image: "/2026/APP_Amulya_Aryan.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/aryan_.singh_.26",
              linkedin: "https://www.linkedin.com/in/amulya-aryan-8359ab325",
              github: "https://github.com/amulya-0779",
            },
          },
        ],
      },
      {
        title: "Cybersecurity",
        icon: "FaShieldHalved",
        description: "Study how to keep software, networks, and data safe.",
        members: [
          {
            name: "Ishan Gupta",
            role: "Lead",
            image: "/2026/CYBER_Ishan_Gupta.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ishangupta294/",
              linkedin: "https://www.linkedin.com/in/ishan-gupta-962a07285/",
              github: "https://github.com/CoderIshanGupta",
            },
          },
          {
            name: "Swarnim Kumar",
            role: "Member",
            image: "/2026/CYBER_Swarnim_Kumar.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/swarnimkumar2134",
              linkedin: "https://www.linkedin.com/in/swarnimkumar2134/",
              github: "https://github.com/sk2329159",
            },
          },
          {
            name: "Srikanth J",
            role: "Member",
            image: "/2026/CYBER_Srikanth_J.webp",
            bio: "",
            social: {
              linkedin: "https://linkedin.com/in/srikanthj13#",
              github: "https://www.github.com/srikanthj13",
            },
          },
          {
            name: "Divyanshu Chand",
            role: "Member",
            image: "/2026/CYBER_Divyanshu_Chand.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/divixx_007",
              linkedin: "https://www.linkedin.com/in/divyanshu-chand-71129b287",
              github: "https://github.com/divixx11",
            },
          },
          {
            name: "Shashank Sharma",
            role: "Member",
            image: "/2026/CYBER_Shashank_Sharma.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/shashank_1527",
              github: "https://github.com/SHASHANK-1527",
            },
          },
          {
            name: "Arya Basak",
            role: "Member",
            image: "/2026/CYBER_Arya_Basak.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/killemwiththevenom",
              linkedin: "https://www.linkedin.com/in/arya-basak-333908293",
              github: "https://github.com/git-arya-4",
            },
          },
          {
            name: "Arin Srivastava",
            role: "Member",
            image: "/2026/CYBER_Arin_Srivastava.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_arrinnn._",
              linkedin: "https://www.linkedin.com/in/arin-srivastava-672947309",
              github: "https://github.com/codear11",
            },
          },
          {
            name: "Saumya",
            role: "Member",
            image: "/2026/CYBER_Saumya.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/lost_in_space0326",
              linkedin: "https://www.linkedin.com/in/saumya-s-782a87323/",
              github: "https://github.com/StarTrek9279",
            },
          },
          {
            name: "Garvita Singh",
            role: "Member",
            image: "/2026/CYBER_Garvita_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/print.hell0.w0rld",
              linkedin: "https://www.linkedin.com/in/garvita-singh-20b0a1322",
              github: "https://github.com/Garviiiii",
            },
          },
          {
            name: "Manish Dey",
            role: "Member",
            image: "/2026/CYBER_Manish_Dey.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/manishdey_87",
              linkedin: "https://www.linkedin.com/in/manish-dey87",
              github: "https://github.com/foresto-dreamer",
            },
          },
          {
            name: "Vidhi Kushawaha",
            role: "Member",
            image: "/2026/CYBER_Vidhi_Kushawaha.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/vidhik_2007",
              linkedin: "https://www.linkedin.com/in/vidhi-kushawaha-61ab89390",
              github: "https://github.com/Vidhik-74",
            },
          },
          {
            name: "Amritesh Biswal",
            role: "Member",
            image: "/2026/CYBER_Amritesh_Biswal.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/amriteshbiswal.1979",
              linkedin: "https://www.linkedin.com/in/amritesh-biswal-9971bb389",
              github: "https://github.com/Amritesh-bit",
            },
          },
          {
            name: "Jeet Naskar",
            role: "Member",
            image: "/2026/CYBER_Jeet_Naskar.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/amritsyncwjeet",
              linkedin: "https://www.linkedin.com/in/jeet-naskar-855281320/",
              github: "https://github.com/nascarjeet",
            },
          },
          {
            name: "Tarush Adesh Pathak",
            role: "Member",
            image: "/2026/CYBER_Tarush_Adesh_Pathak.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/pathak.tarush",
              linkedin: "https://www.linkedin.com/in/tarush-pathak-0a9577380",
              github: "https://github.com/Tarush-Pathak/",
            },
          },
          {
            name: "Dhruv Kumar Singh",
            role: "Member",
            image: "/2026/CYBER_Dhruv_Kumar_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/proxima.centaur1",
              linkedin: "https://www.linkedin.com/in/dhruv-kumar-singh-423187284",
              github: "https://github.com/DhruvKumar-Singh",
            },
          },
          {
            name: "Pracheta Bhattacharya",
            role: "Member",
            image: "/2026/CYBER_Pracheta_Bhattacharya.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/b_u_r_i_e_d",
              linkedin: "https://www.linkedin.com/in/pracheta-bhattacharya-321a493a3",
            },
          },
          {
            name: "Priyanshu",
            role: "Member",
            image: "/2026/CYBER_Priyanshu.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/priyanshu__burdak",
              linkedin: "https://www.linkedin.com/in/priyanshu-burdak-b97974399",
              github: "https://github.com/PriyanshuBurdak",
            },
          },
        ],
      },
      {
        title: "Design & Branding",
        icon: "FaPaintbrush",
        description: "Shape the chapter’s visual identity, from posters to product interfaces.",
        members: [
          {
            name: "Anusuya Srivastava",
            role: "Lead",
            image: "/2026/DESIGN_Anusuya_Srivastava.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/anusuyyyaa/",
              linkedin: "https://www.linkedin.com/in/anusuyasrivastava",
              github: "https://github.com/anusuyasri",
            },
          },
          {
            name: "Sahithi Jalaparti",
            role: "Member",
            image: "/2026/DESIGN_Sahithi_Jalaparti.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/itss_sahithii",
              linkedin: "https://www.linkedin.com/in/sahithi-jalaparti-a7a331214/",
              github: "https://github.com/percyjack123",
            },
          },
          {
            name: "Prateek Priyanshu",
            role: "Member",
            image: "/2026/DESIGN_Prateek_Priyanshu.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/prateek-priyanshu-vc0706hjk/",
              github: "https://github.com/p7xtxxk/",
            },
          },
          {
            name: "Pronay Dutta",
            role: "Member",
            image: "/2026/DESIGN_Pronay_Dutta.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/i_._pronayy",
              linkedin: "https://www.linkedin.com/in/pronay27",
              github: "https://github.com/p7xtxxk/",
            },
          },
          {
            name: "Ashwika Srivastava",
            role: "Member",
            image: "/2026/DESIGN_Ashwika_Srivastava.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ashw1k4",
              linkedin: "https://www.linkedin.com/in/srivastavaashwika",
              github: "https://github.com/srivastavashwika",
            },
          },
          {
            name: "Akshit Jain",
            role: "Member",
            image: "/2026/DESIGN_Akshit_Jain.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/akshit_jain45",
              linkedin: "https://www.linkedin.com/in/akshit-jain-a2300a364",
              github: "https://github.com/Akshit19-05",
            },
          },
          {
            name: "Apoorva Chandra",
            role: "Member",
            image: "/2026/DESIGN_Apoorva_Chandra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_apoorva_chandra_",
              linkedin: "https://www.linkedin.com/in/apoorva-chandra-skyline",
              github: "https://github.com/skyline-nismo",
            },
          },
          {
            name: "Prakriti Pawan",
            role: "Member",
            image: "/2026/DESIGN_Prakriti_Pawan.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/prakritipawan_",
              linkedin: "https://www.linkedin.com/in/prakriti-pawan-20b12936a",
              github: "https://github.com/prakritipawan",
            },
          },
          {
            name: "Pavani Sinha",
            role: "Member",
            image: "/2026/DESIGN_Pavani_Sinha.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/pavanisinha_",
              linkedin: "https://www.linkedin.com/in/pavani-sinha-a70231376",
              github: "https://github.com/pavanisinha",
            },
          },
        ],
      },
      {
        title: "Competitive Programming",
        icon: "FaTerminal",
        description: "Practise algorithms, discuss solutions, and compete against the clock.",
        members: [
          {
            name: "Saanket Mondal",
            role: "Lead",
            image: "/2026/CP_Saanket_Mondal.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/mondalsaanket",
            },
          },
          {
            name: "Shubham Kumar",
            role: "Co-lead",
            image: "/2026/CP_Shubham_Kumar.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_.shubh.u_/",
              linkedin: "https://www.linkedin.com/in/shubham-kumar-177060345",
              github: "https://github.com/Shubham-fs",
            },
          },
          {
            name: "Shubham Kumar",
            role: "Member",
            image: "/2026/CP_Shubham_Kumar2.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_click_club_",
              linkedin: "https://www.linkedin.com/in/shubham-kumar0072",
              github: "https://github.com/ShubhamKumar0072",
            },
          },
          {
            name: "Nikhil Lath",
            role: "Member",
            image: "/2026/CP_Nikhil_Lath.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/nikhil-lath-work",
              github: "https://github.com/nikhillath",
            },
          },
          {
            name: "Mohammad Zeeshan Ahmad",
            role: "Member",
            image: "/2026/CP_Mohammad_Zeeshan_Ahmad.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/mohammadzeeshanahmad-/",
              github: "https://github.com/zee10524",
            },
          },
          {
            name: "Aditya Roy",
            role: "Member",
            image: "/2026/CP_Aditya_Roy.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/adityaroy_18",
              linkedin: "https://www.linkedin.com/in/aditya-roy18",
              github: "https://github.com/Adityaroy000",
            },
          },
          {
            name: "Arka Routh",
            role: "Member",
            image: "/2026/CP_Arka_Routh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/arka_routh",
              linkedin: "https://www.linkedin.com/in/arka-routh-6b9aba343",
              github: "https://github.com/ArkaRouth",
            },
          },
          {
            name: "Sneha Biswas",
            role: "Member",
            image: "/2026/CP_Sneha_Biswas.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/knockitoff_b",
              linkedin: "https://www.linkedin.com/in/sneha-biswas-a969aa305",
              github: "https://github.com/snehabiswas8806",
            },
          },
          {
            name: "Dhruba Kundu",
            role: "Member",
            image: "/2026/CP_Dhruba_Kundu.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/dhrubakunduu___",
              linkedin: "https://www.linkedin.com/in/dhruba-kundu-447a28332",
              github: "https://github.com/dhrubak2004",
            },
          },
          {
            name: "Aditya Kumar Gupta",
            role: "Member",
            image: "/2026/CP_Aditya_Kumar_Gupta.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/adityakgupta0555",
              linkedin: "https://www.linkedin.com/in/aditya-kumar-gupta-10b53b265/",
              github: "https://github.com/AdityaGupta-coder/",
            },
          },
          {
            name: "Divyansh Upadhyay",
            role: "Member",
            image: "/2026/CP_Divyansh_Upadhyay.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/diivyansh_ig",
              linkedin: "https://www.linkedin.com/in/divyansh-upadhyay-50b674370/",
              github: "https://github.com/Divyansh1802",
            },
          },
          {
            name: "Sushree Priyadarshini Upadhyaya",
            role: "Member",
            image: "/2026/CP_Sushree_Priyadarshini_Upadhyaya.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/khu_shii_0/",
              linkedin: "https://www.linkedin.com/in/sushree-priyadarshini-upadhyaya-085440358/",
            },
          },
          {
            name: "Ayush Kumar Singh",
            role: "Member",
            image: "/2026/CP_Ayush_Kumar_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ayushsingh__403",
              linkedin: "https://www.linkedin.com/in/ayush-k-singh-cse/",
              github: "https://github.com/ayush-singh-4286",
            },
          },
          {
            name: "Aditya Raj",
            role: "Member",
            image: "/2026/CP_Aditya_Raj.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/captain_adi_tya_1/",
              linkedin: "https://www.linkedin.com/in/aditya-raj-1135982b1/",
              github: "https://github.com/Aditya1-git",
            },
          },
          {
            name: "Rahul Shaw",
            role: "Member",
            image: "/2026/CP_Rahul_Shaw.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/rahul.shaw.2303",
              linkedin: "https://www.linkedin.com/in/rahul-shaw-8a7b37227",
              github: "https://github.com/Retry01",
            },
          },
          {
            name: "Sunny Kumar",
            role: "Member",
            image: "/2026/CP_Sunny_Kumar.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/sunny._.kumar.01",
              linkedin: "https://www.linkedin.com/in/sunny-kumar-1163a33a2",
              github: "https://github.com/Sunny-kr-01",
            },
          },
          {
            name: "Suryansh",
            role: "Member",
            image: "/2026/CP_Suryansh.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/suryansh5494",
              github: "https://github.com/thatboringcoder",
            },
          },
          {
            name: "Mayank Ranjan",
            role: "Member",
            image: "/2026/CP_Mayank_Ranjan.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/my4nkkkk",
              linkedin: "https://www.linkedin.com/in/mayank-ranjan-785919379",
              github: "https://github.com/mayankranjancoc-byte",
            },
          },
          {
            name: "Akshita Parimal",
            role: "Member",
            image: "/2026/CP_Akshita_Parimal.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/akshita.parimal/",
              linkedin: "https://www.linkedin.com/in/akshita-parimal/",
              github: "https://github.com/akshita-parimal",
            },
          },
        ],
      },
      {
        title: "Public Relations",
        icon: "FaHandshake",
        description: "Connect speakers, campus communities, and partner organisations.",
        members: [
          {
            name: "Mayank Malik",
            role: "Lead",
            image: "/2026/MKT_Mayank_Malik.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/mayank.19__",
              linkedin: "https://www.linkedin.com/in/mayankmalik3009",
              github: "https://github.com/Mayank-git-hubb",
            },
          },
          {
            name: "Jasson Mohanty",
            role: "Member",
            image: "/2026/PR_Jasson_Mohanty.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/j_son.haze",
              linkedin: "https://www.linkedin.com/in/jason-mohanty-ba6754285",
            },
          },
          {
            name: "Jyotsana Sharma",
            role: "Member",
            image: "/2026/PR_Jyotsana_Sharma.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/jyotsana-sharma-272b8931a",
              github: "https://github.com/24051630-star",
            },
          },
          {
            name: "Shreyan Pradhan",
            role: "Member",
            image: "/2026/PR_Shreyan_Pradhan.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/shreyan_5124",
              linkedin: "https://www.linkedin.com/in/shreyan-pradhan-700455363/",
              github: "https://github.com/shreyanpradhan2007",
            },
          },
          {
            name: "Manya Malik",
            role: "Member",
            image: "/2026/PR_Manya_Malik.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/manya_malik",
              linkedin: "https://www.linkedin.com/in/manya-malik-599b71295",
            },
          },
          {
            name: "Shaswat Prasad",
            role: "Member",
            image: "/2026/PR_Shaswat_Prasad.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/shaswat.1303",
              linkedin: "https://www.linkedin.com/in/shaswat-prasad-854b22334",
              github: "https://github.com/Shaswat1303",
            },
          },
          {
            name: "Kritansh Patro",
            role: "Member",
            image: "/2026/PR_Kritansh_Patro.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/kritansh_patro/",
              linkedin: "https://www.linkedin.com/in/kritansh-patro-932257335/",
              github: "https://github.com/KritanshPatro",
            },
          },
          {
            name: "Shreyanjan Neogi",
            role: "Member",
            image: "/2026/PR_Shreyanjan_Neogi.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/shreyanjan1",
              linkedin: "https://www.linkedin.com/in/shreyanjan-neogi-b47734358",
            },
          },
        ],
      },
      {
        title: "Marketing",
        icon: "FaBullhorn",
        description: "Plan campaigns that bring students to our events.",
        members: [
          {
            name: "Mayank Malik",
            role: "Lead",
            image: "/2026/MKT_Mayank_Malik.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/mayank.19__",
              linkedin: "https://www.linkedin.com/in/mayankmalik3009",
              github: "https://github.com/Mayank-git-hubb",
            },
          },
          {
            name: "Sanket Gupta",
            role: "Co-lead",
            image: "/2026/MKT_Sanket_Gupta.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/sanket__214/",
              linkedin: "https://www.linkedin.com/in/sanketgupta02/",
              github: "https://github.com/sanket214gupta",
            },
          },
          {
            name: "Navya Pathak",
            role: "Member",
            image: "/2026/MKT_Navya_Pathak.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_navyapathak_",
              linkedin: "https://www.linkedin.com/in/navya-pathak-40aa762a7/",
              github: "https://www.github.com/navyapath/",
            },
          },
          {
            name: "Aditya Ranjan Sahoo",
            role: "Member",
            image: "/2026/MKT_Aditya_Ranjan_Sahoo.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/adi_tya_.17",
              linkedin: "https://www.linkedin.com/in/Aditya_1717",
              github: "https://www.github.com/Aditya_1717",
            },
          },
          {
            name: "Harsh Nandan Singh",
            role: "Member",
            image: "/2026/MKT_Harsh_Nandan_Singh.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/harsh-nandan-singh",
            },
          },
          {
            name: "Krish Kumar",
            role: "Member",
            image: "/2026/MKT_Krish_Kumar.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/krish_kumar.05",
              linkedin: "https://www.linkedin.com/in/krish-kumar-880b7b318",
              github: "https://github.com/kumarkrish2725",
            },
          },
          {
            name: "Sambit Kumar Mohapatra",
            role: "Member",
            image: "/2026/MKT_Sambit_Kumar_Mohapatra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/sammbit08",
              linkedin: "https://www.linkedin.com/in/sammbit08/",
              github: "https://github.com/sammbit08",
            },
          },
          {
            name: "Arpita Rani Pradhan",
            role: "Member",
            image: "/2026/MKT_Arpita_Rani_Pradhan.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/awwwrpi",
              linkedin: "https://www.linkedin.com/in/arpita-rani-pradhan-559394321/",
            },
          },
          {
            name: "Sachin Kumar Pathak",
            role: "Member",
            image: "/2026/MKT_Sachin_Kumar_Pathak.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/sachinpathak.12",
              linkedin: "https://www.linkedin.com/in/sachin-kumar-pathak-156a82344",
              github: "https://github.com/sachin1262",
            },
          },
          {
            name: "Nilofar Nadeem",
            role: "Member",
            image: "/2026/MKT_Nilofar_Nadeem.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/nilofar_nadeemm",
              linkedin: "https://www.linkedin.com/in/nilofar-nadeem",
            },
          },
          {
            name: "Debasmita Maiti",
            role: "Member",
            image: "/2026/MKT_Debasmita_Maiti.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/__.rupshaaa",
              linkedin: "https://www.linkedin.com/in/debasmita-maiti-517187381",
              github: "https://github.com/debasmita1709",
            },
          },
          {
            name: "Tanishk",
            role: "Member",
            image: "/2026/MKT_Tanishk.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/tanishkaggarwal4792",
              linkedin: "https://www.linkedin.com/in/tanishk-aggarwal-334507394",
              github: "https://github.com/TanishKSSS224",
            },
          },
          {
            name: "Siya Sagnika Sahoo",
            role: "Member",
            image: "/2026/MKT_Siya_Sagnika_Sahoo.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/shy_thoughts_shines",
              linkedin: "https://www.linkedin.com/in/siya-sagnika-sahoo-476917337",
              github: "https://github.com/Tansi2005",
            },
          },
          {
            name: "Ayush Kumar",
            role: "Member",
            image: "/2026/MKT_Ayush_Kumar.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ayushkumar__19",
              linkedin: "https://www.linkedin.com/in/ayush-kumar-142aaa366",
              github: "https://github.com/askforayush-ui",
            },
          },
          {
            name: "Arunav Kumar Singh",
            role: "Member",
            image: "/2026/MKT_Arunav_Kumar_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/arunav_02_07",
              linkedin: "https://www.linkedin.com/in/arunav-singh-b9b31735b",
            },
          },
          {
            name: "Simran Samantra",
            role: "Member",
            image: "/2026/MKT_Simran_Samantra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/simransamantra",
              linkedin: "https://www.linkedin.com/in/simran-samantra-81a0182bb",
              github: "https://github.com/Simran-persian",
            },
          },
          {
            name: "Komal Singh",
            role: "Member",
            image: "/2026/MKT_Komal_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/wdym._.taken",
              linkedin: "https://www.linkedin.com/in/komal-singh-747a1330b/",
              github: "https://github.com/komal-singh25",
            },
          },
          {
            name: "Devansh Kumar Jaiswal",
            role: "Member",
            image: "/2026/MKT_Devansh_Kumar_Jaiswal.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/devansh_25.jaiswal",
              linkedin: "https://www.linkedin.com/in/devansh-jaiswal-a67154275",
              github: "https://github.com/Devansh20062",
            },
          },
          {
            name: "Sayam Mukherjee",
            role: "Member",
            image: "/2026/MKT_Sayam_Mukherjee.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_.wrick._",
              linkedin: "https://www.linkedin.com/in/sayam-mukherjee-b96209324",
            },
          },
          {
            name: "Sounak Chowdhury",
            role: "Member",
            image: "/2026/MKT_Sounak_Chowdhury.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/sounak376",
              linkedin: "https://www.linkedin.com/in/sounak-chowdhury-87804339a/",
              github: "https://github.com/S-28-sudo",
            },
          },
          {
            name: "Aadya Jaiswal",
            role: "Member",
            image: "/2026/MKT_Aadya_Jaiswal.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/aadya_0626",
              linkedin: "https://www.linkedin.com/in/aadya-jaiswal-8a939430a",
            },
          },
          {
            name: "Aarush Roy",
            role: "Member",
            image: "/2026/MKT_Aarush_Roy.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/_iam_aarushroy_",
              github: "https://github.com/Aarushroy2007#",
            },
          },
        ],
      },
      {
        title: "Administration",
        icon: "FaUserShield",
        description: "Coordinate venues, schedules, volunteers, and event logistics.",
        members: [
          {
            name: "Riya Rastogi",
            role: "Lead",
            image: "/2026/ADMIN_Riya_Rastogi.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/rasto_riya",
              linkedin: "https://www.linkedin.com/in/riya-rastogi-83a80b290/",
              github: "https://github.com/RiyaRasto",
            },
          },
          {
            name: "P. Sai Teja",
            role: "Member",
            image: "/2026/ADMIN_P_Sai_Teja.webp",
            bio: "",
            social: {
              linkedin: "https://linkedin.com/in/p-sai-teja-b93a7030b",
              github: "https://github.com/saiteja-001",
            },
          },
          {
            name: "Ronit Chandra",
            role: "Member",
            image: "/2026/ADMIN_Ronit_Chandra.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/ronith-chandra-2016a2283/",
              github: "https://github.com/saiteja-001",
            },
          },
          {
            name: "Ishaan Sharma",
            role: "Member",
            image: "/2026/ADMIN_Ishaan_Sharma.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ishaansharma27",
              linkedin: "https://www.linkedin.com/in/ishaan-sharma-769293333/",
              github: "https://github.com/ishaan64",
            },
          },
          {
            name: "Soumya Mohapatra",
            role: "Member",
            image: "/2026/ADMIN_Soumya_Mohapatra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/soumya_mohapatra1704",
              linkedin: "https://www.linkedin.com/in/soumya-ranjan-mohapatra-856492322",
              github: "https://github.com/Soumya2006158",
            },
          },
          {
            name: "Rahil Khan",
            role: "Member",
            image: "/2026/ADMIN_Rahil_Khan.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/rahil_khan_75",
              linkedin: "https://www.linkedin.com/in/rahil-khan-77453b38b/",
            },
          },
          {
            name: "Rishit Pathak",
            role: "Member",
            image: "/2026/ADMIN_Rishit_Pathak.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/rishit_1328",
              linkedin: "https://www.linkedin.com/in/rishit-pathak-75a2ba345",
            },
          },
          {
            name: "Priya Ranjan",
            role: "Member",
            image: "/2026/ADMIN_Priya_Ranjan.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/pri.y1306",
              linkedin: "https://www.linkedin.com/in/priya-ranjan-847353285",
              github: "https://github.com/kajaljul19",
            },
          },
          {
            name: "Madhulika Dubey",
            role: "Member",
            image: "/2026/ADMIN_Madhulika_Dubey.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/madhu.lika_03",
              linkedin: "https://www.linkedin.com/in/madhulika-dubey-14a25237b",
              github: "https://github.com/madhulika0302",
            },
          },
          {
            name: "Tanmay",
            role: "Member",
            image: "/2026/ADMIN_Tanmay.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/urbanexplorer1207",
              linkedin: "https://www.linkedin.com/in/tanmay-832697371",
              github: "https://github.com/tanmay1207",
            },
          },
          {
            name: "Sankalp Kumar Singh",
            role: "Member",
            image: "/2026/ADMIN_Sankalp_Kumar_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ronith.chandra",
              linkedin: "https://www.linkedin.com/in/sankalp-kumar-singh-99445238a",
              github: "https://github.com/RonitChandra20",
            },
          },
          {
            name: "Siddharth Kumar Singh",
            role: "Member",
            image: "/2026/ADMIN_Siddharth_Kumar_Singh.webp",
            bio: "",
            social: {
              linkedin: "https://www.linkedin.com/in/siddharth-kumar-singh-ab563a379",
            },
          },
        ],
      },
      {
        title: "Socials",
        icon: "FaHashtag",
        description: "Capture campus moments and tell the chapter’s stories online.",
        members: [
          {
            name: "Priyansh Mishra",
            role: "Lead",
            image: "/2026/SOCIALS_Priyansh_Mishra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/priyanshmishra_",
              linkedin: "https://www.linkedin.com/in/priyansh-mishra-2a45b01b4",
              github: "https://github.com/priyanshmishra1012",
            },
          },
          {
            name: "Ishan Singh",
            role: "Member",
            image: "/2026/SOCIALS_Ishan_Singh.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/ishan.sngh",
              linkedin: "https://www.linkedin.com/in/ishansng",
              github: "https://github.com/ishansng",
            },
          },
          {
            name: "Astik Mohapatra",
            role: "Member",
            image: "/2026/SOCIALS_Astik_Mohapatra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/astiks__",
              linkedin: "https://www.linkedin.com/in/astik-mohapatra-404229304",
              github: "https://github.com/Astikzz",
            },
          },
          {
            name: "Mayank Kumar",
            role: "Member",
            image: "/2026/SOCIALS_Mayank_Kumar.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/mayankk13_",
              linkedin: "https://www.linkedin.com/in/mayankk13",
              github: "https://github.com/kaioO-13",
            },
          },
          {
            name: "Trisha",
            role: "Member",
            image: "/2026/SOCIALS_Trisha.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/trisha_09",
              linkedin: "https://www.linkedin.com/in/trisha-89726b335",
              github: "https://github.com/Trisha240S",
            },
          },
          {
            name: "Anubhav Mishra",
            role: "Member",
            image: "/2026/SOCIALS_Anubhav_Mishra.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/anubhavmishra1412",
              linkedin: "https://www.linkedin.com/in/anubhav-mishra-238ab1359",
              github: "https://github.com/AnubhavM1412",
            },
          },
          {
            name: "Anand",
            role: "Member",
            image: "/2026/SOCIALS_Anand.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/anandk0_0",
              linkedin: "https://www.linkedin.com/in/anand-kumar-7aa8ab244",
              github: "https://github.com/anandk0-0",
            },
          },
          {
            name: "Vidya Verma",
            role: "Member",
            image: "/2026/SOCIALS_Vidya_Verma.webp",
            bio: "",
            social: {
              instagram: "https://www.instagram.com/vidya2silly",
              linkedin: "https://www.linkedin.com/in/vidya-verma-ba4498373",
              github: "https://github.com/vi6yav",
            },
          },
        ],
      },
    ],
  },
};
export const domains = rosters[currentYear].domains;

export const guide = {
  hello: "Hey, I’m Kiko!",
  home:
    "Welcome to " +
    fullName +
    ". Try tracing a line across the mask with your finger or mouse. Scroll a little further and I’ll show you where the teams train.",
  chapter:
    "I’m catching my breath by the photos. Swipe through them to see us together on campus, or open the chapter story to learn how we work.",
  domains:
    "Give me a second to catch my breath! Stir the sparks in the helmet, then pick a seal to see what that team builds. Tap Meet the team to open their book.",
  archive:
    "These are the events we’ve run on campus. Pick a poster to open its photo gallery, then tap a shot for a closer look.",
  about:
    "We build projects and run events together. Swipe through the chapter photos, then scroll down to see how technical and creative teams work together.",
  members:
    "Start with our faculty mentor and student leaders. Looking for a friend? Search by name, or switch the year to find an earlier team.",
  shelf:
    "Choose a book by its spine, then tap the cover. You’ll find a portrait on one page and the member’s own words on the next, where they’ve shared them.",
  album:
    "Tap a photograph to see it at full size. Swipe through the gallery, then head back to Events to explore another day on campus.",
  contact:
    "Tell us what you’d like to ask or build together. The form opens a draft in your email app. Check it and press Send there, or copy the draft to use elsewhere.",
  join: "Thinking of joining? Look through the teams in Members and pick what you’d like to try. Recruitment updates on Instagram will tell you when to apply.",
  faq: "Curious about joining? Tap a question to open the answer. If you still have a question, head to Contact and write to the chapter.",
};
