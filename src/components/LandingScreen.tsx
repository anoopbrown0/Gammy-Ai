import React, { useState } from "react";
import { LucideIcon } from "./LucideIcon";
import { GammyLogo } from "./GammyLogo";
import { ElasticGridBackground } from "./ElasticGridBackground";
import morningDeskPhoto from "../assets/images/gammy_life_morning_desk_1797947792845.jpg";
import cafeMobilePhoto from "../assets/images/gammy_life_cafe_mobile_1797947792350.jpg";
import eveningReviewPhoto from "../assets/images/gammy_life_evening_review_1797947799239.jpg";

interface LandingScreenProps {
  onOpenAuth: (mode: "login" | "signup") => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  onOpenPayment?: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onOpenAuth,
  isDark,
  setIsDark,
  onOpenPayment,
}) => {
  // Interactive mini preview for prospective users
  const [demoHabits, setDemoHabits] = useState([
    { id: "1", name: "Deep Focus (90 min)", icon: "Code", color: "#3B82F6", streak: 19, days: [true, true, true, true, true, false, true] },
    { id: "2", name: "Morning Meditation", icon: "Brain", color: "#8B5CF6", streak: 14, days: [true, true, true, false, true, true, true] },
    { id: "3", name: "Hydrate (3L Water)", icon: "Droplets", color: "#06B6D4", streak: 26, days: [true, true, true, true, true, true, true] },
    { id: "4", name: "Strength Training", icon: "Flame", color: "#2563EB", streak: 11, days: [true, false, true, true, false, true, true] },
  ]);

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [reviewCategory, setReviewCategory] = useState<"all" | "tech" | "health" | "founders">("all");
  const [isReviewsExpanded, setIsReviewsExpanded] = useState(false);

  const toggleDemoDay = (habitIndex: number, dayIndex: number) => {
    setDemoHabits((prev) => {
      const next = [...prev];
      const habit = { ...next[habitIndex] };
      const days = [...habit.days];
      days[dayIndex] = !days[dayIndex];
      habit.days = days;
      habit.streak = days.filter(Boolean).length >= 5 ? habit.streak + 1 : Math.max(0, habit.streak - 1);
      next[habitIndex] = habit;
      return next;
    });
  };

  const daysOfWeek = ["M", "T", "W", "T", "F", "S", "S"];

  const benefits = [
    {
      icon: "Zap",
      title: "Zero-Latency Matrix",
      desc: "Log daily habits in under 2 seconds. A dense 31-day visual ledger engineered for zero friction.",
      badge: "High Density",
    },
    {
      icon: "RefreshCw",
      title: "Real-Time Cloud Isolation",
      desc: "Instant per-account synchronization across Mac, iPhone, and Windows with strict privacy isolation.",
      badge: "Instant Sync",
    },
    {
      icon: "Bot",
      title: "24/7 Behavioral AI Coach",
      desc: "Personalized behavioral coaching, habit stacking blueprints, and burnout recovery protocols.",
      badge: "Gemini 2.5",
    },
    {
      icon: "TrendingUp",
      title: "Velocity & Streak Metrics",
      desc: "Precise completion analytics, streak velocity charts, and daily momentum indicators.",
      badge: "Analytics",
    },
    {
      icon: "PauseCircle",
      title: "Graceful Rest & Pause",
      desc: "Take sick days, travels, or deliberate rest without snapping your psychological momentum.",
      badge: "Resilience",
    },
    {
      icon: "Sparkles",
      title: "Clean Celestial Physics",
      desc: "Scroll-reactive elastic grid, subtle starlight blast particles, dark/light memory, and minimal design.",
      badge: "Pure Minimal",
    },
  ];

  const comparisonRows = [
    { 
      feature: "Active Habits Allowance", 
      proValue: "Unlimited Habits", 
      freeValue: "Up to 3 Habits",
      isCustomText: true 
    },
    { 
      feature: "Instant 31-day visual matrix ledger", 
      flow: true, 
      others: true 
    },
    { 
      feature: "Multi-device real-time cloud sync", 
      flow: true, 
      others: true 
    },
    { 
      feature: "Individual email data isolation", 
      flow: true, 
      others: true 
    },
    { 
      feature: "24/7 Behavioral AI Strategist & Advice", 
      flow: true, 
      others: false 
    },
    { 
      feature: "Velocity & Performance Analytics", 
      flow: true, 
      others: false 
    },
    { 
      feature: "100% Ad-Free Minimalist Interface", 
      flow: true, 
      others: true 
    },
    { 
      feature: "7-Day Full Money-Back Guarantee", 
      flow: true, 
      others: true 
    },
  ];

  const faqs = [
    {
      q: "How many habits can I add as a Normal (Free) user vs Pro?",
      a: "A Normal (Free) user can create and track up to 3 active habits with full access to the 31-day matrix ledger and daily checkmarks. When you want to track more than 3 habits, Gammy prompts you to unlock Gammy Pro. For just ₹299 (one-time lifetime fee), Pro users get unlimited habits with zero caps, lifelong cloud sync, and 24/7 AI behavioral coaching."
    },
    {
      q: "How does the scroll-reactive minimal grid background work?",
      a: "The grid runs on a real-time spring-mass physics simulation. As you scroll, the grid smoothly glides with continuous parallax, while subtle micro-dot particles occasionally blast across the deep blue canvas at very low opacity to maintain a pristine, minimal aesthetic."
    },
    {
      q: "How does habit isolation work across different email accounts?",
      a: "Each account has its own secure, isolated database partition in the cloud. Habits added under your email are only visible and accessible when logged in with that specific verified account."
    },
    {
      q: "How does real-time sync keep desktop and mobile aligned?",
      a: "When you log in on desktop and mobile with the same email, your habits and check-in logs synchronize instantly through Firestore. Any checkmark on one device updates on all your other screens in real time."
    },
    {
      q: "How does the 7-Day 100% Refund Policy work?",
      a: "Every Gammy Pro purchase comes with our ironclad 7-Day 100% Money-Back Guarantee. If you feel Gammy does not help your daily habits and focus, simply email us or message support within 7 days. We issue a full 100% refund directly back to your original UPI account (GPay/PhonePe/Paytm) or card within 24 hours. Zero questions asked."
    },
    {
      q: "What payment methods are supported for the ₹299 Lifetime Pass?",
      a: "We support instant 1-click Razorpay payments including all UPI apps (Google Pay, PhonePe, Paytm, CRED, BHIM), dynamic QR codes, NetBanking, and all major Credit & Debit cards protected by 256-bit bank-grade SSL encryption."
    },
    {
      q: "How does the built-in AI Coach assist my daily routine?",
      a: "The Gemini AI Coach analyzes your completion patterns, suggests actionable habit stacking rules, and gives personalized advice whenever momentum dips."
    },
  ];

  const reviewsList = [
    {
      name: "Vikram Malhotra",
      category: "tech",
      role: "Lead Full-Stack Engineer, Bangalore",
      avatar: "VM",
      streak: "74-day coding streak",
      verifiedVia: "Razorpay Verified",
      review: "Gammy's 31-day horizontal matrix is the first tracker that doesn't feel like a chore. The instant Razorpay checkout for ₹299 lifetime was effortless, and the clean deep blue aesthetic is soothing and distraction-free.",
    },
    {
      name: "Pooja Sundaram",
      category: "health",
      role: "Product Designer & Marathoner, Mumbai",
      avatar: "PS",
      streak: "92-day 5AM workout streak",
      verifiedVia: "PhonePe Verified",
      review: "I switched from Notion spreadsheets to Gammy in 5 minutes. The 7-day refund guarantee gave me peace of mind, but after 2 days I was already hooked. The clean dark theme and subtle shooting particles are gorgeous.",
    },
    {
      name: "Aditya Roy",
      category: "founders",
      role: "Tech Founder & Angel Investor, Gurugram",
      avatar: "AR",
      streak: "58-day meditation streak",
      verifiedVia: "Card Verified",
      review: "Having my morning stack locked into Gammy increased my deep work output by 40%. Getting lifelong access for ₹299 with zero subscriptions was the easiest ROI decision I've made this year.",
    },
    {
      name: "Dr. Rohan Varma",
      category: "health",
      role: "Medical Resident, AIIMS New Delhi",
      avatar: "RV",
      streak: "88-day reading & hydration",
      verifiedVia: "Paytm Verified",
      review: "With chaotic hospital shifts, the 1-click ticking and offline sync are absolute life-savers. Gammy is blisteringly fast on mobile and desktop without any ads or distractions.",
    },
    {
      name: "Sneha Kapur",
      category: "tech",
      role: "AI Researcher & Author, Hyderabad",
      avatar: "SK",
      streak: "63-day research writing",
      verifiedVia: "Card Verified",
      review: "The Gemini AI integration isn't a gimmick; it analyzes my completion ledger and pinpoints where my evening friction occurs. Plus, the deep blue tones feel like high-end craftsmanship.",
    },
    {
      name: "Karthik Iyer",
      category: "health",
      role: "Staff DevOps Architect, Chennai",
      avatar: "KI",
      streak: "110-day gym & clean eating",
      verifiedVia: "UPI Verified",
      review: "I've tried Streaks, Habitica, and Todoist. None of them match Gammy's horizontal 31-day visual bird's eye view. The ₹299 lifetime deal with Razorpay was instantaneous.",
    },
    {
      name: "Ananya Deshmukh",
      category: "founders",
      role: "Indie Hacker & Creator, Pune",
      avatar: "AD",
      streak: "46-day daily shipping",
      verifiedVia: "UPI Verified",
      review: "The friction-free UI is unmatched. Most habit apps try to gamify with silly RPG pets; Gammy treats you like a focused professional. Clean typography and minimal deep blue mode.",
    },
    {
      name: "Marcus Vance",
      category: "tech",
      role: "Senior iOS Engineer, London",
      avatar: "MV",
      streak: "81-day Swift practice",
      verifiedVia: "Visa Verified",
      review: "The spring physics on the scroll-reactive grid and the keyboard shortcuts feel so native. Knowing there is a 7-day refund policy made it a no-brainer, but I'll be using this forever.",
    },
  ];

  const filteredReviews = reviewsList.filter(
    (item) => reviewCategory === "all" || item.category === reviewCategory
  );
  const displayedReviews = isReviewsExpanded ? filteredReviews : filteredReviews.slice(0, 3);

  const lifestyleMoments = [
    {
      image: morningDeskPhoto,
      alt: "Software engineer checking his morning habit grid on a laptop with coffee at a sunlit wooden desk",
      step: "01 · Morning desk",
      title: "Start with a clear plan",
      caption: "Open your 31-day matrix over morning coffee and lock in your top targets.",
    },
    {
      image: cafeMobilePhoto,
      alt: "Product designer tapping her phone at a bright window cafe table to log a daily habit",
      step: "02 · On the move",
      title: "Check in from anywhere",
      caption: "Tap a day circle on mobile between meetings or during a quick cafe break.",
    },
    {
      image: eveningReviewPhoto,
      alt: "Professional reviewing her weekly progress tracker on a laptop from a calm living room sofa at twilight",
      step: "03 · Evening review",
      title: "Protect your momentum",
      caption: "Review your weekly streak from the couch and wind down knowing you showed up.",
    },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col font-home transition-colors duration-300 relative overflow-x-hidden ${
        isDark
          ? "dark bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,rgba(59,130,246,0.28),transparent_70%),radial-gradient(ellipse_70%_45%_at_90%_25%,rgba(99,102,241,0.16),transparent_65%),radial-gradient(ellipse_60%_45%_at_10%_65%,rgba(14,165,233,0.12),transparent_65%),linear-gradient(180deg,#040817_0%,#07112B_38%,#050C20_72%,#030714_100%)] text-slate-100 selection:bg-blue-500 selection:text-white"
          : "bg-[radial-gradient(ellipse_90%_50%_at_50%_-10%,rgba(147,197,253,0.45),transparent_65%),radial-gradient(ellipse_65%_40%_at_90%_22%,rgba(199,210,254,0.4),transparent_60%),radial-gradient(ellipse_55%_40%_at_8%_62%,rgba(186,230,253,0.32),transparent_60%),linear-gradient(180deg,#FFFFFF_0%,#F4F8FF_45%,#ECF2FF_100%)] text-slate-900 selection:bg-blue-100 selection:text-blue-950"
      }`}
    >
      {/* Clean Minimal Blue-Toned Elastic Grid with Finer Blocks & Moving Hover Cursor */}
      <ElasticGridBackground isDark={isDark} gridSpacing={24} />

      {/* 1. CLEAN ARCHITECTURAL NAVBAR */}
      <header
        className={`w-full sticky top-0 z-50 transition-colors backdrop-blur-2xl border-b ${
          isDark
            ? "bg-[#04091A]/70 border-white/[0.06]"
            : "bg-white/75 border-slate-200/70"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Brand */}
          <button
            type="button"
            className="flex items-center gap-2.5 group cursor-pointer shrink-0 no-hover-pop"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="transition-transform duration-200 group-hover:scale-105">
              <GammyLogo size={28} />
            </div>
            <span className={`font-home-display text-lg font-bold tracking-tight whitespace-nowrap ${isDark ? "text-white" : "text-slate-950"}`}>
              Gammy
            </span>
          </button>

          {/* Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide">
            {[
              { href: "#demo", label: "Demo" },
              { href: "#benefits", label: "Capabilities" },
              { href: "#comparison", label: "Compare" },
              { href: "#pricing", label: "Pricing" },
              { href: "#reviews", label: "Reviews" },
              { href: "#faq", label: "FAQ" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline underline-offset-4 ${
                  isDark ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Zone */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 ${
                isDark
                  ? "bg-white/[0.05] border-white/15 text-slate-200 hover:text-white hover:bg-white/[0.1]"
                  : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
              }`}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-label="Toggle theme"
            >
              <LucideIcon name={isDark ? "Sun" : "Moon"} size={15} strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className={`text-xs font-semibold px-3.5 py-2 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                isDark
                  ? "text-slate-200 hover:text-white hover:bg-white/[0.06]"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
              }`}
            >
              Sign In
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth("signup")}
              className={`text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 cursor-pointer shadow-sm whitespace-nowrap shrink-0 ${
                isDark
                  ? "bg-white text-slate-950 hover:bg-blue-50"
                  : "bg-slate-950 text-white hover:bg-slate-800"
              }`}
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-20 sm:pt-28 pb-16 sm:pb-24 max-w-5xl mx-auto px-4 sm:px-6 text-center z-10">
        {/* Soft Ambient Gradient Halo */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 w-[min(780px,92vw)] h-[320px] rounded-full blur-3xl -z-10 ${
            isDark
              ? "bg-gradient-to-r from-blue-600/20 via-sky-500/18 to-indigo-600/20"
              : "bg-gradient-to-r from-blue-300/35 via-sky-200/40 to-indigo-300/30"
          }`}
        />

        {/* Clean Unboxed Hero Kicker */}
        <p className={`text-xs font-medium tracking-wide mb-6 flex flex-wrap items-center justify-center gap-2 ${
          isDark ? "text-sky-300/95" : "text-blue-700"
        }`}>
          <span>2,840+ builders tracking daily</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span>31-Day Visual Matrix</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span>Zero Ads</span>
        </p>

        {/* Minimal Short Hero Title with Outfit Display Font */}
        <div className="max-w-3xl mx-auto">
          <h1
            style={{ textWrap: "balance" }}
            className={`font-home-display text-5xl sm:text-6xl md:text-7xl font-normal tracking-[-0.03em] leading-[1.04] ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Build habits that{" "}
            <span
              className={`font-bold text-transparent bg-clip-text ${
                isDark
                  ? "bg-gradient-to-r from-sky-300 via-blue-300 to-indigo-300"
                  : "bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600"
              }`}
            >
              stick.
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          className={`mt-6 sm:mt-7 text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-normal ${
            isDark ? "text-slate-300/90" : "text-slate-600"
          }`}
        >
          Track core habits on an instant 31-day visual matrix with cloud sync and calm daily focus.
        </p>

        {/* Clean Primary & Secondary CTAs */}
        <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto w-full">
          <button
            type="button"
            onClick={() => onOpenAuth("signup")}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 hover:from-blue-500 hover:via-indigo-500 hover:to-sky-400 text-white shadow-lg shadow-blue-600/30 hover:shadow-sky-500/35 whitespace-nowrap shrink-0"
          >
            <span>Start Tracking Free</span>
            <LucideIcon name="ArrowRight" size={15} strokeWidth={2} />
          </button>

          <a
            href="#demo"
            className={`w-full sm:w-auto px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 hover:-translate-y-0.5 backdrop-blur-sm whitespace-nowrap shrink-0 ${
              isDark
                ? "bg-white/[0.06] border-white/20 text-white hover:bg-white/[0.12] hover:border-blue-400/50"
                : "bg-white border-slate-300 text-slate-900 hover:bg-slate-50 hover:border-blue-400 shadow-xs"
            }`}
          >
            <LucideIcon name="Play" size={12} className={`fill-current ${isDark ? "text-sky-300" : "text-blue-600"}`} />
            <span>Interactive Demo</span>
          </a>
        </div>

        {/* Clean Trust Strip */}
        <div
          className={`mt-10 flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-xs font-medium ${
            isDark ? "text-slate-300" : "text-slate-700"
          }`}
        >
          <div className="flex items-center gap-1.5">
            <LucideIcon name="Check" size={14} className={isDark ? "text-sky-300" : "text-blue-600"} strokeWidth={2.5} />
            <span>Up to 3 habits free forever</span>
          </div>
          <span aria-hidden="true" className="hidden sm:inline opacity-35">·</span>
          <div className="flex items-center gap-1.5">
            <LucideIcon name="Check" size={14} className={isDark ? "text-sky-300" : "text-blue-600"} strokeWidth={2.5} />
            <span>No credit card required</span>
          </div>
          <span aria-hidden="true" className="hidden sm:inline opacity-35">·</span>
          <div className="flex items-center gap-1.5">
            <LucideIcon name="Check" size={14} className={isDark ? "text-sky-300" : "text-blue-600"} strokeWidth={2.5} />
            <span>7-Day 100% money-back guarantee</span>
          </div>
        </div>

        {/* Key Metrics Three-Column Clean Strip */}
        <div
          className={`grid grid-cols-3 divide-x mt-14 pt-8 border-t max-w-xl mx-auto text-center ${
            isDark ? "divide-white/[0.08] border-white/[0.08]" : "divide-slate-200/80 border-slate-200/80"
          }`}
        >
          <div className="px-3">
            <p className={`text-2xl sm:text-3xl font-extrabold font-mono tabular-nums tracking-tight text-transparent bg-clip-text ${isDark ? "bg-gradient-to-b from-white to-blue-200" : "bg-gradient-to-b from-slate-950 to-blue-700"}`}>
              100%
            </p>
            <p className={`text-[11px] font-medium mt-1.5 ${isDark ? "text-slate-300/90" : "text-slate-600"}`}>
              Cloud Isolation
            </p>
          </div>
          <div className="px-3">
            <p className={`text-2xl sm:text-3xl font-extrabold font-mono tabular-nums tracking-tight text-transparent bg-clip-text ${isDark ? "bg-gradient-to-b from-sky-200 to-blue-400" : "bg-gradient-to-b from-blue-600 to-indigo-700"}`}>
              31-Day
            </p>
            <p className={`text-[11px] font-medium mt-1.5 ${isDark ? "text-slate-300/90" : "text-slate-600"}`}>
              High-Density Ledger
            </p>
          </div>
          <div className="px-3">
            <p className={`text-2xl sm:text-3xl font-extrabold font-mono tabular-nums tracking-tight text-transparent bg-clip-text ${isDark ? "bg-gradient-to-b from-cyan-200 to-indigo-300" : "bg-gradient-to-b from-indigo-600 to-sky-700"}`}>
              &lt; 2s
            </p>
            <p className={`text-[11px] font-medium mt-1.5 ${isDark ? "text-slate-300/90" : "text-slate-600"}`}>
              Daily Check-in Time
            </p>
          </div>
        </div>
      </section>

      {/* 2B. REAL-LIFE MOMENTS SHOWCASE */}
      <section
        id="in-action"
        className={`py-16 sm:py-22 max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10 border-t ${
          isDark ? "border-white/[0.06]" : "border-slate-200/70"
        }`}
      >
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? "text-sky-300" : "text-blue-700"}`}>
            Real Daily Routines
          </p>
          <h2
            style={{ textWrap: "balance" }}
            className={`font-home-display text-2xl sm:text-4xl font-bold tracking-[-0.02em] ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Made for calm, everyday focus.
          </h2>
          <p className={`mt-2.5 text-sm ${isDark ? "text-slate-300/90" : "text-slate-600"}`}>
            How builders, designers, and professionals use Gammy from morning to night.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {lifestyleMoments.map((item) => (
            <figure
              key={item.step}
              className="group flex flex-col"
            >
              <div
                className={`relative aspect-[4/3] w-full rounded-2xl overflow-hidden border transition-all duration-300 ${
                  isDark
                    ? "bg-gradient-to-b from-[#0A1736] to-[#060D21] border-white/[0.08] shadow-xl shadow-black/25 group-hover:border-sky-400/35"
                    : "bg-slate-100 border-slate-200/80 shadow-lg shadow-blue-900/[0.06] group-hover:border-blue-300"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t ${
                    isDark ? "from-[#04091B]/55 via-[#04091B]/15 to-transparent" : "from-slate-950/20 to-transparent"
                  }`}
                />
              </div>
              <figcaption className="mt-4 px-0.5">
                <p className={`text-xs font-mono font-medium ${isDark ? "text-sky-300" : "text-blue-700"}`}>
                  {item.step}
                </p>
                <h3 className={`font-home-display text-base font-semibold mt-1 ${isDark ? "text-white" : "text-slate-950"}`}>
                  {item.title}
                </h3>
                <p className={`text-xs sm:text-[13px] leading-relaxed mt-1 ${isDark ? "text-slate-300/90" : "text-slate-600"}`}>
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE DEMO SHOWCASE */}
      <section
        id="demo"
        className={`py-16 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 w-full relative z-10 border-t ${
          isDark ? "border-white/[0.08]" : "border-slate-200"
        }`}
      >
        <div className="text-center mb-10">
          <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? "text-sky-300" : "text-blue-700"}`}>
            Live Matrix Preview
          </p>
          <h2
            style={{ textWrap: "balance" }}
            className={`font-home-display text-2xl sm:text-4xl font-bold tracking-[-0.02em] ${isDark ? "text-white" : "text-slate-950"}`}
          >
            Test the live matrix ledger.
          </h2>
          <p className={`mt-2.5 text-sm max-w-md mx-auto ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Click any day circle to complete habits and feel the responsive feedback.
          </p>
        </div>

        {/* Clean Gradient Glass Container */}
        <div
          className={`relative rounded-3xl border p-5 sm:p-8 backdrop-blur-2xl overflow-hidden transition-all duration-300 ${
            isDark
              ? "bg-gradient-to-b from-[#0C1838]/85 via-[#071128]/90 to-[#04091B]/95 border-white/[0.09] shadow-[0_28px_70px_-18px_rgba(0,0,0,0.65)]"
              : "bg-gradient-to-b from-white via-[#F9FBFF] to-[#F0F6FF] border-blue-100/90 shadow-xl shadow-blue-900/[0.06]"
          }`}
        >
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />
          {/* Header Bar */}
          <div
            className={`flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b gap-3 ${
              isDark ? "border-white/[0.08]" : "border-slate-200"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  isDark ? "bg-blue-500/15 text-sky-300 border border-blue-400/25" : "bg-blue-50 text-blue-700 border border-blue-100"
                }`}
              >
                <LucideIcon name="Target" size={18} strokeWidth={2} />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className={`text-sm font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
                    Weekly Matrix Ledger
                  </h3>
                  <span aria-hidden="true" className={`text-xs ${isDark ? "text-slate-500" : "text-slate-300"}`}>·</span>
                  <span className={`text-xs font-medium ${isDark ? "text-sky-300" : "text-blue-700"}`}>
                    Interactive Preview
                  </span>
                </div>
                <p className={`text-xs mt-0.5 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  Click circles to toggle checkmarks and streaks
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className={`text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:underline self-start sm:self-auto whitespace-nowrap ${
                isDark ? "text-sky-300 hover:text-sky-200" : "text-blue-700 hover:text-blue-800"
              }`}
            >
              <span>Sign in to save personal habits</span>
              <LucideIcon name="ArrowRight" size={13} strokeWidth={2} />
            </button>
          </div>

          {/* Matrix Rows */}
          <div className="mt-5 space-y-2.5">
            {/* Desktop Column Labels */}
            <div
              className={`hidden sm:grid grid-cols-12 gap-2 text-xs font-semibold px-3 pb-2 border-b ${
                isDark ? "border-white/[0.08] text-slate-300" : "border-slate-200 text-slate-600"
              }`}
            >
              <div className="col-span-5 sm:col-span-4">Habit Target</div>
              <div className="col-span-5 sm:col-span-6 flex justify-between px-2 font-mono">
                {daysOfWeek.map((d, i) => (
                  <span key={i} className="w-7 text-center">
                    {d}
                  </span>
                ))}
              </div>
              <div className="col-span-2 text-right">Streak</div>
            </div>

            {demoHabits.map((habit, hIdx) => (
              <div
                key={habit.id}
                className={`p-3 rounded-xl border transition-all duration-200 ${
                  isDark
                    ? "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06] hover:border-blue-400/35"
                    : "bg-slate-50/90 border-slate-200/80 hover:bg-white hover:border-slate-300"
                }`}
              >
                {/* Mobile View */}
                <div className="sm:hidden space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 shadow-xs"
                        style={{ backgroundColor: habit.color }}
                      >
                        <LucideIcon name={habit.icon} size={14} strokeWidth={2.2} />
                      </div>
                      <span className={`text-xs font-semibold truncate ${isDark ? "text-white" : "text-slate-950"}`}>
                        {habit.name}
                      </span>
                    </div>

                    <span className={`font-mono tabular-nums text-xs font-bold shrink-0 ${isDark ? "text-sky-300" : "text-blue-700"}`}>
                      {habit.streak}d streak
                    </span>
                  </div>

                  <div className={`flex items-center justify-between gap-1 pt-2 border-t ${isDark ? "border-white/[0.08]" : "border-slate-200"}`}>
                    {habit.days.map((isDone, dIdx) => (
                      <div key={dIdx} className="flex-1 flex flex-col items-center gap-1">
                        <span className={`text-[10px] font-mono font-medium ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                          {daysOfWeek[dIdx]}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleDemoDay(hIdx, dIdx)}
                          className="day-cell-btn p-0.5 rounded-full cursor-pointer focus:outline-none transition-transform duration-150 hover:scale-110 active:scale-95"
                          title={`Toggle ${daysOfWeek[dIdx]}`}
                        >
                          <div
                            className={`h-7 w-7 rounded-full flex items-center justify-center transition-all duration-150 border ${
                              isDone
                                ? "text-white border-transparent shadow-xs"
                                : isDark
                                ? "bg-white/[0.05] border-white/15 text-slate-400 hover:border-white/30"
                                : "bg-white border-slate-300 text-slate-500 hover:border-slate-400 shadow-2xs"
                            }`}
                            style={{
                              backgroundColor: isDone ? habit.color : undefined,
                            }}
                          >
                            {isDone ? (
                              <span className="text-xs font-bold leading-none">✓</span>
                            ) : (
                              <span className="text-[10px] opacity-50">·</span>
                            )}
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Desktop View */}
                <div className="hidden sm:grid grid-cols-12 gap-2 items-center">
                  <div className="col-span-5 sm:col-span-4 flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 shadow-xs"
                      style={{ backgroundColor: habit.color }}
                    >
                      <LucideIcon name={habit.icon} size={14} strokeWidth={2.2} />
                    </div>
                    <span className={`text-xs font-semibold truncate ${isDark ? "text-white" : "text-slate-950"}`}>
                      {habit.name}
                    </span>
                  </div>

                  <div className="col-span-5 sm:col-span-6 flex justify-between px-2">
                    {habit.days.map((isDone, dIdx) => (
                      <button
                        key={dIdx}
                        type="button"
                        onClick={() => toggleDemoDay(hIdx, dIdx)}
                        className="day-cell-btn w-7 h-7 flex items-center justify-center rounded-full cursor-pointer focus:outline-none transition-transform duration-150 hover:scale-110 active:scale-95"
                        title={`Toggle ${daysOfWeek[dIdx]}`}
                      >
                        <div
                          className={`h-6 w-6 rounded-full flex items-center justify-center transition-all duration-150 border ${
                            isDone
                              ? "text-white border-transparent shadow-xs"
                              : isDark
                              ? "bg-white/[0.05] border-white/15 text-slate-400 hover:border-white/30"
                              : "bg-white border-slate-300 text-slate-500 hover:border-slate-400 shadow-2xs"
                          }`}
                          style={{
                            backgroundColor: isDone ? habit.color : undefined,
                          }}
                        >
                          {isDone ? (
                            <span className="text-[11px] font-bold leading-none">✓</span>
                          ) : (
                            <span className="text-[10px] opacity-50">·</span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="col-span-2 text-right">
                    <span className={`font-mono tabular-nums text-xs font-bold ${isDark ? "text-sky-300" : "text-blue-700"}`}>
                      {habit.streak}d
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CAPABILITIES BENTO GRID */}
      <section
        id="benefits"
        className={`py-16 sm:py-24 border-t transition-colors relative z-10 bg-transparent ${
          isDark ? "border-white/[0.08]" : "border-slate-200"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? "text-sky-300" : "text-blue-700"}`}>
              Core Architecture
            </p>
            <h2
              style={{ textWrap: "balance" }}
              className={`font-home-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] ${isDark ? "text-white" : "text-slate-950"}`}
            >
              Built for speed, privacy, and discipline.
            </h2>
            <p className={`mt-2.5 text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              Gammy strips away bloated menus to deliver a hyper-focused visual matrix for your non-negotiables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl border backdrop-blur-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-1 ${
                  isDark
                    ? "bg-gradient-to-b from-[#0B1734]/75 to-[#060D21]/85 border-white/[0.08] hover:border-sky-400/35 hover:shadow-[0_14px_34px_-10px_rgba(56,189,248,0.16)]"
                    : "bg-gradient-to-b from-white to-[#F5F9FF] border-slate-200/75 hover:border-blue-300 shadow-sm shadow-blue-900/[0.03]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isDark
                          ? "bg-gradient-to-br from-blue-500/20 to-indigo-500/15 text-sky-300 border border-sky-400/20"
                          : "bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-700 border border-blue-100"
                      }`}
                    >
                      <LucideIcon name={b.icon} size={20} strokeWidth={2} />
                    </div>
                    <span className={`text-[11px] font-mono tabular-nums font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      0{i + 1} · {b.badge}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
                    {b.title}
                  </h3>
                  <p className={`mt-2 text-xs sm:text-[13px] leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPARISON SECTION: FREE TIER (3 HABITS) VS GAMMY PRO (UNLIMITED) */}
      <section
        id="comparison"
        className={`py-16 sm:py-24 border-t transition-colors relative z-10 bg-transparent ${
          isDark ? "border-white/[0.08]" : "border-slate-200"
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? "text-sky-300" : "text-blue-700"}`}>
              Transparent Comparison
            </p>
            <h2
              style={{ textWrap: "balance" }}
              className={`font-home-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] ${isDark ? "text-white" : "text-slate-950"}`}
            >
              Free vs Pro: Everything at a glance.
            </h2>
            <p className={`mt-2.5 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              Free users can track up to 3 habits with zero ads. Upgrade to Pro for unlimited habits.
            </p>
          </div>

          <div
            className={`relative rounded-3xl border overflow-hidden backdrop-blur-xl ${
              isDark
                ? "bg-gradient-to-b from-[#0A1634]/85 to-[#050B1D]/92 border-white/[0.08] shadow-xl shadow-black/30"
                : "bg-gradient-to-b from-white to-[#F4F8FF] border-blue-100/90 shadow-lg shadow-blue-900/[0.05]"
            }`}
          >
            <div aria-hidden="true" className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
            {/* Table Header */}
            <div
              className={`grid grid-cols-12 p-4 sm:px-6 text-xs font-semibold border-b ${
                isDark ? "border-white/[0.1] text-slate-200" : "border-slate-200 text-slate-800"
              }`}
            >
              <div className="col-span-6">Features & Limits</div>
              <div className={`col-span-3 text-center font-bold ${isDark ? "text-sky-300" : "text-blue-700"}`}>
                Gammy Pro (₹299)
              </div>
              <div className={`col-span-3 text-center font-semibold ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                Normal / Free
              </div>
            </div>

            {/* Table Rows */}
            {comparisonRows.map((row, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-12 p-4 sm:px-6 items-center text-xs sm:text-[13px] border-b last:border-0 transition-colors ${
                  isDark ? "border-white/[0.06] hover:bg-white/[0.03]" : "border-slate-100 hover:bg-slate-50/80"
                } ${idx % 2 === 0 ? (isDark ? "bg-white/[0.02]" : "bg-slate-50/60") : ""}`}
              >
                <div className={`col-span-6 font-medium ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                  {row.feature}
                </div>
                <div className="col-span-3 flex justify-center text-center">
                  {(row as any).isCustomText ? (
                    <span className={`font-bold text-xs font-mono ${isDark ? "text-sky-300" : "text-blue-700"}`}>
                      {(row as any).proValue}
                    </span>
                  ) : row.flow ? (
                    <span className={isDark ? "text-sky-300" : "text-blue-600"}>
                      <LucideIcon name="Check" size={16} strokeWidth={2.5} />
                    </span>
                  ) : (
                    <span className={isDark ? "text-slate-500" : "text-slate-400"}>
                      <LucideIcon name="Minus" size={14} />
                    </span>
                  )}
                </div>
                <div className="col-span-3 flex justify-center text-center">
                  {(row as any).isCustomText ? (
                    <span className={`font-semibold text-xs font-mono ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                      {(row as any).freeValue}
                    </span>
                  ) : row.others ? (
                    <span className={isDark ? "text-emerald-400" : "text-emerald-600"}>
                      <LucideIcon name="Check" size={16} strokeWidth={2.5} />
                    </span>
                  ) : (
                    <span className={isDark ? "text-slate-500" : "text-slate-400"}>
                      <LucideIcon name="Minus" size={14} />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. REVIEWS & TESTIMONIALS (3 Initial + Expand Option) */}
      <section
        id="reviews"
        className={`py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10 border-t ${
          isDark ? "border-white/[0.08]" : "border-slate-200"
        }`}
      >
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className={`text-xs font-medium mb-2.5 flex items-center justify-center gap-2 ${isDark ? "text-sky-300" : "text-blue-700"}`}>
            <span>★ 4.96 / 5.0</span>
            <span aria-hidden="true" className="opacity-40">·</span>
            <span>Rated by 2,840+ Members</span>
          </p>
          <h2
            style={{ textWrap: "balance" }}
            className={`font-home-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] ${isDark ? "text-white" : "text-slate-950"}`}
          >
            Trusted by focused professionals.
          </h2>
          <p className={`mt-2.5 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Engineers, founders, and doctors using Gammy to build lifelong discipline.
          </p>

          {/* Category Tabs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Reviews" },
              { id: "tech", label: "Tech & Engineers" },
              { id: "founders", label: "Founders & Creators" },
              { id: "health", label: "Health & Athletes" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewCategory(tab.id as any)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  reviewCategory === tab.id
                    ? isDark
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-sm shadow-blue-600/25"
                      : "bg-gradient-to-r from-slate-950 to-blue-950 text-white font-semibold shadow-sm"
                    : isDark
                    ? "bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.08]"
                    : "bg-white/90 border border-slate-200/80 text-slate-700 hover:text-slate-950 hover:border-blue-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedReviews.map((item, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl border backdrop-blur-xl transition-all duration-200 flex flex-col justify-between hover:-translate-y-0.5 ${
                isDark
                  ? "bg-gradient-to-b from-[#0B1633]/80 to-[#060C1F]/88 border-white/[0.08] hover:border-sky-400/30 hover:shadow-[0_14px_30px_-10px_rgba(37,99,235,0.18)]"
                  : "bg-gradient-to-b from-white to-[#F6F9FF] border-slate-200/80 hover:border-blue-300 shadow-sm shadow-blue-900/[0.03]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5 text-xs">
                  <span className={isDark ? "text-sky-300 tracking-widest" : "text-blue-600 tracking-widest"}>
                    ★★★★★
                  </span>
                  <span className={`font-medium ${isDark ? "text-emerald-300" : "text-emerald-700"}`}>
                    {item.verifiedVia}
                  </span>
                </div>

                <p className={`text-xs sm:text-[13px] leading-relaxed ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                  "{item.review}"
                </p>
              </div>

              <div className={`mt-5 pt-3.5 border-t flex items-center justify-between gap-2 ${isDark ? "border-white/[0.08]" : "border-slate-200"}`}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                      isDark ? "bg-white/[0.1] text-white" : "bg-slate-100 text-slate-900"
                    }`}
                  >
                    {item.avatar}
                  </div>
                  <div className="min-w-0">
                    <h5 className={`text-xs font-semibold truncate ${isDark ? "text-white" : "text-slate-950"}`}>
                      {item.name}
                    </h5>
                    <p className={`text-[11px] truncate ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                      {item.role}
                    </p>
                  </div>
                </div>

                <span className={`text-[11px] font-mono tabular-nums font-semibold shrink-0 ${isDark ? "text-sky-300" : "text-blue-700"}`}>
                  {item.streak.split(" ")[0]}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Expand / Collapse Button */}
        {filteredReviews.length > 3 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setIsReviewsExpanded(!isReviewsExpanded)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border whitespace-nowrap ${
                isDark
                  ? "bg-white/[0.06] border-white/15 text-slate-100 hover:bg-white/[0.12]"
                  : "bg-white border-slate-300 text-slate-900 hover:bg-slate-50 shadow-xs"
              }`}
            >
              <span>{isReviewsExpanded ? "Show fewer reviews" : `Show all ${filteredReviews.length} reviews`}</span>
              <LucideIcon name={isReviewsExpanded ? "ChevronUp" : "ChevronDown"} size={14} />
            </button>
          </div>
        )}
      </section>

      {/* 7. PRICING SECTION: MODERN CLEAN DUAL-CARD (FREE 3 HABITS VS PRO UNLIMITED) */}
      <section
        id="pricing"
        className={`py-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 w-full relative z-10 border-t ${
          isDark ? "border-white/[0.08]" : "border-slate-200"
        }`}
      >
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? "text-sky-300" : "text-blue-700"}`}>
            Membership Pricing
          </p>
          <h2
            style={{ textWrap: "balance" }}
            className={`font-home-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] ${isDark ? "text-white" : "text-slate-950"}`}
          >
            Simple, honest, transparent tiers.
          </h2>
          <p className={`mt-2.5 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Track up to 3 habits 100% free forever. Upgrade to Pro for lifetime unlimited habits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch max-w-4xl mx-auto">
          {/* Card 1: Normal / Free Tier (Up to 3 Habits) */}
          <div
            className={`p-7 sm:p-8 rounded-3xl border backdrop-blur-xl transition-all duration-200 flex flex-col justify-between hover:-translate-y-1 ${
              isDark
                ? "bg-gradient-to-b from-[#09142E]/82 to-[#050B1C]/90 border-white/[0.08] hover:border-white/[0.18]"
                : "bg-gradient-to-b from-white to-[#F5F9FF] border-slate-200/85 hover:border-blue-200 shadow-md shadow-blue-900/[0.04]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
                  Normal / Free Tier
                </h3>
                <span className={`text-xs font-medium ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  Free Forever
                </span>
              </div>

              <div className="flex items-baseline gap-2 my-4">
                <span className={`text-4xl sm:text-5xl font-extrabold font-mono tabular-nums tracking-tight ${isDark ? "text-white" : "text-slate-950"}`}>
                  ₹0
                </span>
                <span className={`text-xs ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  no card needed
                </span>
              </div>

              <p className={`text-xs sm:text-[13px] leading-relaxed mb-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                Ideal for starting your routine. Track up to 3 habits with the 31-day visual matrix.
              </p>

              <div className="space-y-3 text-xs sm:text-[13px]">
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-blue-500/15 text-sky-300" : "bg-blue-50 text-blue-700"}`}>
                    <LucideIcon name="Check" size={11} strokeWidth={2.5} />
                  </div>
                  <span className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                    Up to 3 active habits allowed
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-blue-500/15 text-sky-300" : "bg-blue-50 text-blue-700"}`}>
                    <LucideIcon name="Check" size={11} strokeWidth={2.5} />
                  </div>
                  <span className={isDark ? "text-slate-200" : "text-slate-700"}>
                    Full 31-day visual matrix ledger
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-blue-500/15 text-sky-300" : "bg-blue-50 text-blue-700"}`}>
                    <LucideIcon name="Check" size={11} strokeWidth={2.5} />
                  </div>
                  <span className={isDark ? "text-slate-200" : "text-slate-700"}>
                    Streak tracker & daily checkmarks
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-blue-500/15 text-sky-300" : "bg-blue-50 text-blue-700"}`}>
                    <LucideIcon name="Check" size={11} strokeWidth={2.5} />
                  </div>
                  <span className={isDark ? "text-slate-200" : "text-slate-700"}>
                    Dark and Light theme memory
                  </span>
                </div>
                <div className="flex items-center gap-2.5 opacity-70">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-white/[0.06] text-slate-400" : "bg-slate-100 text-slate-500"}`}>
                    <LucideIcon name="X" size={10} />
                  </div>
                  <span className={isDark ? "text-slate-300" : "text-slate-600"}>
                    More than 3 habits locked (Requires Pro)
                  </span>
                </div>
                <div className="flex items-center gap-2.5 opacity-70">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-white/[0.06] text-slate-400" : "bg-slate-100 text-slate-500"}`}>
                    <LucideIcon name="X" size={10} />
                  </div>
                  <span className={isDark ? "text-slate-300" : "text-slate-600"}>
                    24/7 AI Behavior Coach not included
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenAuth("signup")}
              className={`mt-8 w-full py-3 px-5 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap ${
                isDark
                  ? "bg-white/[0.06] border-white/15 text-white hover:bg-white/[0.12]"
                  : "bg-slate-100 border-slate-300 text-slate-900 hover:bg-slate-200"
              }`}
            >
              <span>Get Started Free (3 Habits)</span>
              <LucideIcon name="ArrowRight" size={13} />
            </button>
          </div>

          {/* Card 2: Pro Lifetime (Unlimited Habits) */}
          <div
            className={`p-7 sm:p-8 rounded-3xl border backdrop-blur-xl transition-all duration-200 flex flex-col justify-between relative overflow-hidden hover:-translate-y-1 ${
              isDark
                ? "bg-gradient-to-br from-[#112457]/95 via-[#0B173B]/95 to-[#060C22]/98 border-sky-400/35 shadow-[0_24px_65px_-12px_rgba(37,99,235,0.34)] hover:border-sky-300/55"
                : "bg-gradient-to-br from-[#FFFFFF] via-[#F2F7FF] to-[#E5EEFF] border-blue-300/90 shadow-xl shadow-blue-500/15 hover:border-blue-400"
            }`}
          >
            {/* Top luminous gradient beam */}
            <div className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-sky-300 to-indigo-500" />

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
                  Gammy Pro Lifetime Pass
                </h3>
                <span className={`text-xs font-semibold ${isDark ? "text-sky-300" : "text-blue-700"}`}>
                  Unlimited Habits
                </span>
              </div>

              <div className="flex items-baseline gap-2 my-4">
                <span className={`text-4xl sm:text-5xl font-extrabold font-mono tabular-nums tracking-tight ${isDark ? "text-sky-300" : "text-blue-700"}`}>
                  ₹299
                </span>
                <span className={`text-xs ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  one-time fee · lifetime access
                </span>
              </div>

              <p className={`text-xs sm:text-[13px] leading-relaxed mb-6 ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                Zero limits. Add as many habits as your life requires, with AI guidance and real-time cloud sync.
              </p>

              <div className="space-y-3 text-xs sm:text-[13px]">
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-blue-500/25 text-sky-300" : "bg-blue-100 text-blue-700"}`}>
                    <LucideIcon name="Zap" size={11} strokeWidth={2.5} />
                  </div>
                  <span className={`font-bold ${isDark ? "text-sky-200" : "text-blue-800"}`}>
                    Unlimited habits — add 10, 20, or 50+ habits
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-blue-500/25 text-sky-300" : "bg-blue-100 text-blue-700"}`}>
                    <LucideIcon name="Check" size={11} strokeWidth={2.5} />
                  </div>
                  <span className={isDark ? "text-slate-100" : "text-slate-800"}>
                    Real-time cloud sync across all your devices
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-blue-500/25 text-sky-300" : "bg-blue-100 text-blue-700"}`}>
                    <LucideIcon name="Check" size={11} strokeWidth={2.5} />
                  </div>
                  <span className={isDark ? "text-slate-100" : "text-slate-800"}>
                    24/7 AI Behavior Coach & habit stacking
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-blue-500/25 text-sky-300" : "bg-blue-100 text-blue-700"}`}>
                    <LucideIcon name="Check" size={11} strokeWidth={2.5} />
                  </div>
                  <span className={isDark ? "text-slate-100" : "text-slate-800"}>
                    Velocity analytics & weekly progress summaries
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isDark ? "bg-emerald-500/20 text-emerald-300" : "bg-emerald-100 text-emerald-700"}`}>
                    <LucideIcon name="ShieldCheck" size={11} strokeWidth={2.5} />
                  </div>
                  <span className={`font-semibold ${isDark ? "text-emerald-300" : "text-emerald-700"}`}>
                    7-Day 100% Full Money-Back Guarantee
                  </span>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => (onOpenPayment ? onOpenPayment() : onOpenAuth("signup"))}
                className="mt-8 w-full py-3.5 px-5 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:via-indigo-500 hover:to-sky-500 text-white shadow-lg shadow-blue-600/30 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <LucideIcon name="Sparkles" size={15} />
                <span>Unlock Unlimited Habits (₹299)</span>
              </button>

              <div
                className={`mt-3 pt-2.5 border-t flex items-center justify-between text-[11px] ${
                  isDark ? "border-white/[0.1] text-slate-300" : "border-slate-200 text-slate-600"
                }`}
              >
                <span className={`font-medium ${isDark ? "text-emerald-300" : "text-emerald-700"}`}>100% Refund in 24h</span>
                <span>Razorpay Secured (UPI & Cards)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section
        id="faq"
        className={`py-16 sm:py-24 border-t transition-colors relative z-10 bg-transparent ${
          isDark ? "border-white/[0.08]" : "border-slate-200"
        }`}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? "text-sky-300" : "text-blue-700"}`}>
              Support & Clarity
            </p>
            <h2
              style={{ textWrap: "balance" }}
              className={`font-home-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] ${isDark ? "text-white" : "text-slate-950"}`}
            >
              Frequently asked questions.
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`rounded-xl border backdrop-blur-md transition-all duration-200 overflow-hidden ${
                  isDark
                    ? "bg-[#060C1E]/85 border-white/[0.1] hover:border-blue-400/35"
                    : "bg-white/95 border-slate-200 hover:border-slate-300 shadow-2xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="no-hover-pop w-full p-4.5 text-left flex justify-between items-center gap-4 cursor-pointer"
                >
                  <span className={`text-xs sm:text-sm font-semibold ${isDark ? "text-white" : "text-slate-950"}`}>
                    {faq.q}
                  </span>
                  <LucideIcon
                    name={activeFaq === i ? "ChevronUp" : "ChevronDown"}
                    size={16}
                    className={`${isDark ? "text-sky-300" : "text-blue-700"} shrink-0`}
                  />
                </button>
                {activeFaq === i && (
                  <div
                    className={`px-4.5 pb-4 text-xs sm:text-[13px] leading-relaxed border-t pt-3 ${
                      isDark ? "border-white/[0.08] text-slate-200" : "border-slate-100 text-slate-700"
                    }`}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLEAN SEMI-ELLIPSE GRADIENT GLASS FOOTER */}
      <footer className="relative z-10 overflow-hidden pt-24 sm:pt-32 pb-10 sm:pb-12 bg-transparent">
        {/* Ambient soft glow radiating behind the semi-ellipse crest */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 top-10 sm:top-14 w-[92%] max-w-4xl h-44 rounded-full blur-3xl ${
            isDark
              ? "bg-gradient-to-r from-sky-300/[0.12] via-blue-200/[0.16] to-indigo-300/[0.12]"
              : "bg-gradient-to-r from-blue-300/35 via-sky-200/45 to-indigo-200/35"
          }`}
        />

        {/* Rising Semi-Ellipse Gradient Glass Dome (clean & minimal across both themes) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 top-10 sm:top-12 w-[165%] sm:w-[140%] max-w-[2000px] h-[125%] rounded-t-[100%] border-t backdrop-blur-2xl overflow-hidden transition-colors duration-500 ${
            isDark
              ? "bg-gradient-to-b from-white/[0.14] via-sky-100/[0.07] to-blue-200/[0.03] border-white/30 shadow-[0_-24px_90px_-16px_rgba(186,230,253,0.20),inset_0_1px_0_rgba(255,255,255,0.32)]"
              : "bg-gradient-to-b from-white/85 via-sky-50/75 to-blue-100/55 border-white/95 shadow-[0_-24px_80px_-18px_rgba(37,99,235,0.16),inset_0_1px_0_rgba(255,255,255,1)]"
          }`}
        >
          {/* Specular gradient crest highlight following the arc */}
          <div
            className={`absolute inset-x-0 top-0 h-28 ${
              isDark
                ? "bg-gradient-to-b from-white/[0.12] via-sky-200/[0.05] to-transparent"
                : "bg-gradient-to-b from-white/90 via-sky-100/35 to-transparent"
            }`}
          />
          <div
            className={`absolute left-1/2 -translate-x-1/2 top-0 w-3/4 h-[1px] bg-gradient-to-r from-transparent to-transparent ${
              isDark ? "via-white/60" : "via-sky-300/80"
            }`}
          />
        </div>

        {/* Footer Card & Content Layered on Top of the Semi-Ellipse */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div
            className={`rounded-3xl border px-6 sm:px-12 py-12 sm:py-16 relative overflow-hidden backdrop-blur-2xl transition-colors duration-500 ${
              isDark
                ? "bg-gradient-to-b from-white/[0.11] via-[#0B1738]/60 to-[#060E26]/75 border-white/20 shadow-[0_24px_60px_-18px_rgba(2,6,23,0.75),inset_0_1px_0_rgba(255,255,255,0.22)]"
                : "bg-gradient-to-b from-white/85 via-white/68 to-blue-50/55 border-white/90 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]"
            }`}
          >
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent to-transparent ${
                isDark ? "via-sky-200/70" : "via-sky-400/65"
              }`}
            />
            <h2
              style={{ textWrap: "balance" }}
              className={`font-home-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              Start your habit architecture today.
            </h2>
            <p className={`mt-2.5 text-xs sm:text-sm max-w-sm mx-auto ${isDark ? "text-slate-200/90" : "text-slate-600"}`}>
              Track up to 3 habits completely free. Level up to unlimited whenever you are ready.
            </p>

            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => onOpenAuth("signup")}
                className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shadow-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 hover:from-blue-500 hover:via-indigo-500 hover:to-sky-400 text-white shadow-blue-600/30 hover:shadow-sky-500/35 whitespace-nowrap"
              >
                Start tracking free
              </button>
            </div>
          </div>

          <div
            className={`mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between text-xs gap-3 ${
              isDark ? "border-white/[0.14] text-slate-200/85" : "border-slate-900/[0.08] text-slate-600"
            }`}
          >
            <div className="flex items-center gap-2">
              <GammyLogo size={18} />
              <span className={`font-bold ${isDark ? "text-white" : "text-slate-950"}`}>Gammy</span>
              <span>© {new Date().getFullYear()} Minimal Habit Systems</span>
            </div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="no-hover-pop hover:underline cursor-pointer"
              >
                Sign in
              </button>
              <a href="#benefits" className="hover:underline">
                Capabilities
              </a>
              <a href="#comparison" className="hover:underline">
                Comparison
              </a>
              <a href="#faq" className="hover:underline">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingScreen;
