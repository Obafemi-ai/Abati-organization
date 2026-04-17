import React from 'react';
import { Globe, HandHeart, Lightbulb, ShieldCheck, Users } from 'lucide-react';

export const NGO_DETAILS = {
  name: "Obafemi Abati Foundation",
  motto: "Legacy defined by action, One for all, all for one",
  registration: "RC.83844709",
  address: "Plot 9, Agoro Court, Odunifa Street by Kano Street, Ebute Metta, Lagos",
  nairaAccount: {
    number: "1029681768",
    bank: "United Bank for Africa (UBA)",
    name: "Obafemi Abati Foundation"
  },
  dollarAccount: {
    number: "1700001897",
    bank: "Eco Bank"
  },
  pillars: [
    {
      title: "Community Development",
      desc: "Fostering grassroots infrastructure and social cohesion programs through localized leadership and sustainable planning.",
      icon: <Globe size={24} />,
      color: "bg-[#002147]",
      textColor: "text-white",
      delay: 0.1
    },
    {
      title: "Less Privileged Support",
      desc: "Direct intervention for food security, health, and primary education essentials for underserved families in urban and rural clusters.",
      icon: <HandHeart size={24} />,
      isLarge: true,
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
      delay: 0.2
    },
    {
      title: "Policy Sensitization",
      desc: "Advocating for inclusive social policies and civic awareness among local populations to ensure fair representation.",
      icon: <Lightbulb size={24} />,
      color: "bg-white",
      textColor: "text-stone-900",
      delay: 0.3
    },
    {
      title: "Peace Promotion",
      desc: "Conflict resolution training and peacebuilding initiatives in diverse communities to foster long-term stability.",
      icon: <ShieldCheck size={24} />,
      color: "bg-stone-200",
      textColor: "text-stone-900",
      delay: 0.4
    },
    {
      title: "Vulnerable Empowerment",
      desc: "Skill acquisition and micro-grants for widows and unemployed youth to build economic resilience.",
      icon: <Users size={24} />,
      color: "bg-[#F27D26]",
      textColor: "text-white",
      delay: 0.5
    }
  ],
  roadmap: [
    { year: "2024—2025", title: "Community & Widow Empowerment", desc: "Upholding and supporting the Okobaba community through the Okobaba Football Club initiative and providing sustainable livelihood programs for widows." },
    { year: "2026", title: "Sustainable Agri-Orchards", desc: "Launching community-managed farms that fund local scholarship programs through sustainable cash-crop harvesting." },
    { year: "2027 & Beyond", title: "Abati Leadership Institute", desc: "Construction of a premier residential academy for high-potential, low-income students focusing on ethics and governance.", isDark: true }
  ],
  faqs: [
    { q: "How are the funds utilized?", a: "85% of all donations go directly to program implementation, with 15% reserved for administrative transparency and operational audits." },
    { q: "Is the foundation registered?", a: "Yes, we are a fully registered Non-Governmental Organization with the Corporate Affairs Commission (CAC) under registration number RC. 8384709." },
    { q: "Can I volunteer as a mentor?", a: "Absolutely. We are always looking for professionals to join our Mentorship Circles. Please reach out via our contact form." }
  ],
  impactStats: [
    { value: 2500, label: "People Impacted", suffix: "+" },
    { value: 17, label: "Projects Completed", suffix: "" },
    { value: 15, label: "Communities Reached", suffix: "" },
    { value: 92, label: "Scholarships Awarded", suffix: "%" }
  ],
  successStories: [
    {
      name: "Obafemi Abati Initiatives",
      role: "Scholarship Recipient",
      story: "Through the foundation's comprehensive support, we've seen a remarkable shift in educational access. Their commitment goes beyond financial aid, providing the mentorship and resources necessary for students to excel in competitive academic environments and secure their future careers."
    },
    {
      name: "Obafemi Abati",
      role: "Widow Empowerment Program",
      story: "After losing my husband, I had no means of income. The micro-grant and tailoring training from the foundation helped me start a business that now supports my four children."
    },
    {
      name: "Okobaba Community",
      role: "Okobaba Football Club Initiative",
      story: "The Okobaba Football Club initiative has provided a vital platform for our youth to develop their talents and stay engaged in positive activities. It's more than just a game; it's building discipline, teamwork, and a sense of pride within our community."
    }
  ]
};
