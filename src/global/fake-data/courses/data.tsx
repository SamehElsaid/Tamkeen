import type { Course } from "./type";

export const courses: Course[] = [
  {
    id: 1,
    title: "Web Development for Screen Reader Users",
    institution: "TechAccess Institute",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCra29HIrGwMvKG5ZAkthhBkfktyBFCwJYI6XuV9O43l_GjnMWL1tziQVEnQtEOVDAsmyk5-KXoLBl5VfEI1_1OebGTUKEEQ8IcsE9_g7FKl9hN1fwXANhcyPdp6CsBan9oKPk6KCDvpOwoWAEm95aWSo9thnTF8_JOtuXzWZ2X3ou73HiFMHjycG4CACJooeQMQLw1ks9KaqzOHarpb2zGXH8YUEEQuDT3qworhXTShEH_WGsJcMKKOmgzIMmF1ovSphYiK2oDQN2w",
    imageAlt: "Person working on a laptop with code on the screen",
    badges: [
      { text: "Screen Reader Friendly", color: "green" },
      { text: "Beginner", color: "gray" },
    ],
    rating: 4.8,
    reviews: 120,
    duration: "12 Weeks",
  },
  {
    id: 2,
    title: "Inclusive Leadership & Management",
    institution: "Enterprise Skills Co.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAaeD7DHVQcTBW5fO3i77EBGVkLtJnhul2G3HjwBLldxFAEIkdriyCtqbzcFxLg6htrI2CK2U1BYmTZCA2drpL6DAVi3cHSIyNPWnxlbkVFFHXDCC3hsoo8pAu7zB1RsVhGA4WeKDpRTKfW4DVqyLZInRPTVG7yLA-zHxkRwVfaUyoR59GqnhGT9nrS6xXpjTnL4zm_mQvX5NMQUC5zJpozN9mDigj7WUg_yryzNTovjuScHdwfoFATLyYiKECbzizSIRDypDCY1e_W",
    imageAlt: "Two colleagues collaborating at a desk in a modern office",
    badges: [
      { text: "ASL Interpreted", color: "blue" },
      { text: "Intermediate", color: "gray" },
    ],
    rating: 4.9,
    reviews: 85,
    duration: "4 Weeks",
  },
  {
    id: 3,
    title: "Data Science with Assistive Technology",
    institution: "DataForAll University",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCalRue-Gcvm5-QsUQZ1KofmQ3mQcc8uUZvefnVUWOZrMlacuPqgvGVQa2ryQAh8Jc1fproxW6bnHBugOykiQzWdjnOvUW0PgT5nxyMYuso7HdpMi1nb6_D3bL3-1Kpi56QltRsINoE3ZdG9oqmr_tYT95AoOZDzDICQ1RhSdOwHNja1jw--pvpmQOIg2zLosVkBUbu--GkmPtwGb0Loa79BAPOIsRClQLtoRyFUnQCicC4l8VYhTZ_uXqfbE7U6CEBSDRTdsx-wuRR",
    imageAlt: "Data visualization dashboard on a monitor screen",
    badges: [
      { text: "Assistive Tech Ready", color: "purple" },
      { text: "Advanced", color: "gray" },
    ],
    rating: 4.7,
    reviews: 203,
    duration: "16 Weeks",
  },
  {
    id: 4,
    title: "Principles of Digital Accessibility",
    institution: "Design Matters",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCXokNZ1i2PLRNsGtGuJ0_FUg0i-iSrPbUc4DUNl_e-RzXqRLBrxdJZ_2saiMsWHAfQuXzHlrH2kpEU0G-lA10mc5HOZ8UqANGVGhuVLoZENb7eyNTn5a-2purDBsFVEgclw2J3lUkToyP2pdMxGeVEzFNR6B4Ho7efyLp8izxxJaQXD8DR7dHtwpb_gluXfu3KxfnjVYVpOGLBKD-bmiDv4MRdftm81XKyWnrJE9cW-F_nb3GzHpSdmoUHdYltaBFOnUKxO45vAqbY",
    imageAlt: "Close up of wireframing UI designs on paper",
    badges: [
      { text: "Keyboard Navigable", color: "green" },
      { text: "Beginner", color: "gray" },
    ],
    rating: 4.9,
    reviews: 310,
    duration: "6 Weeks",
  },
  {
    id: 5,
    title: "Project Management for Neurodiverse Teams",
    institution: "Global PM Institute",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB5vbuzIGSMXfFIzJSZ00MpRzkYLkvp6ruuG6kjI6carfiJx0q-jvlR_4DbqPvnWN-aB2OADkV35eo5tkBSrY2ahLlkjKUoQmud7pTW2ykZmz7MdGbR6IGYaSppGSiSWYmb1ausW3-RO0kDe2BcAWZJ73WWDVbtsYP5QizQLnPqWG0srlb2-bq9eojSaB_Un21kSz9pmmK0G8uUc-PAzHrMPGm_BB0oFGkhppCk-wKeeV8HaF6XSbQcEiLULiDRU--kMMl-2FLNstoA",
    imageAlt: "Team meeting discussing project on whiteboard",
    badges: [
      { text: "Captions", color: "blue" },
      { text: "Intermediate", color: "gray" },
    ],
    rating: 4.6,
    reviews: 56,
    duration: "8 Weeks",
  },
  {
    id: 6,
    title: "Advanced Audio Engineering",
    institution: "SoundTech Academy",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBBsZRwIax3ycNF-VOt3c6vPz8oqmRiMh0a9MdemAJ43bb_8A50u1QauO6JeV2G47dco3Dk4A1KJ4uxLW9hZoSEIW5gAxXZStWBLD-rJ-nLK1O4YlSPYh7oRpN4SjEtWWQLt27pVAFy64uhBDrdHvxv2PJ6xMDEQRmTkqdcv-8BisLYclNG-RLnDpdoMCTXehrKf8W8A-gU8kdzcvl3mHAMIAjl6Y9FgFVGdWp3J5ouOEdpW4pHhjtXxPVef8ewtqeMESoR-MgGwiP",
    imageAlt: "Woman wearing headphones using a laptop",
    badges: [
      { text: "Audio Description", color: "purple" },
      { text: "Advanced", color: "gray" },
    ],
    rating: 4.8,
    reviews: 92,
    duration: "20 Weeks",
  },
];
