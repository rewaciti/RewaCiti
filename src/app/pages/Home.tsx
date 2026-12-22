import { useEffect, useState } from "react";
import Navbar from "@/shared/components/Layout/Navbar";
import PropertySection from "../../features/clientPortal/properties/components/PropertySection";
import FAQSection from "../../features/clientPortal/faq/components/FAQSection";
import Footer from "@/shared/components/Layout/Footer";
import { Link, useNavigate } from "react-router";
import { FiSearch, FiArrowRight } from "react-icons/fi";
import useScrollToHash from "@/shared/hooks/useScrollToHash";
import { Helmet } from "react-helmet-async";
import CustomDropdown from "@/shared/components/CustomDropdown";
import { usePropertyStore } from "@/shared/store/usePropertyStore";
import type { Step } from "@/types";

// Same container as the Navbar, Footer and every inner page.
const PAGE_CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10";

// Same serif as the Navbar (load Fraunces once in index.html):
// <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&display=swap" rel="stylesheet">
const SERIF = { fontFamily: '"Fraunces", "Playfair Display", Georgia, serif' };

type ListingTab = "all" | "rent" | "buy";

const TABS: { id: ListingTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "rent", label: "Rent" },
  { id: "buy", label: "Buy" },
];

// Adjust to match the categories your listings actually use
const PROPERTY_TYPES = ["Apartment / Flat", "Self-contain", "Mini Flat", "Shared room", "Land"];

const FIELD_LABEL =
  "mb-1 block text-[10px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400";
const FIELD_INPUT =
  "w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 outline-none dark:text-white dark:placeholder:text-gray-500";

const services = [
  {
    img: "/logo/servicecontainer/Icon Container (3).png",
    text: "Property Discovery",
    description: "Find properties, rent, buy, sell and arrange property inspections.",
    to: "/properties",
  },
  {
    img: "/logo/servicecontainer/Icon Container (4).png",
    text: "Property Marketing & Valuation",
    description: "Professional valuation, marketing and negotiation to unlock property value.",
    to: "/Service#valuation",
  },
  {
    img: "/logo/servicecontainer/Icon Container (5).png",
    text: "Property Management",
    description: "Tenant support, property upkeep, rent and compliance handled for you.",
    to: "/Service#Management",
  },
  {
    img: "/logo/servicecontainer/Icon Container (6).png",
    text: "Real Estate Investment",
    description: "Market insight and strategy to build and grow a stronger portfolio.",
    to: "/Service#marketing",
  },
];

const stepsData: Step[] = [
  {
    id: 1,
    step: "Step 01",
    title: "Discover a World of Possibilities",
    description:
      "Your journey begins with exploring our carefully curated property listings. Use our intuitive search tools to filter properties based on your preferences.",
  },
  {
    id: 2,
    step: "Step 02",
    title: "Narrowing Down Your Choices",
    description:
      "Once you've found properties that catch your eye, make a shortlist. This allows you to compare and revisit your favorites as you make your decision.",
  },
  {
    id: 3,
    step: "Step 03",
    title: "Personalized Guidance",
    description:
      "Have questions about a property or need more information? Our dedicated team of real estate experts is just a call or message away.",
  },
  {
    id: 4,
    step: "Step 04",
    title: "See It for Yourself",
    description:
      "Arrange viewings of the properties you're interested in. We'll coordinate with the property owners and accompany you to get a firsthand look at your potential new home.",
  },
  {
    id: 5,
    step: "Step 05",
    title: "Making Informed Decisions",
    description:
      "Before making an offer, our team will assist you with due diligence, including property inspections, legal checks, and market analysis. We want you to be fully informed.",
  },
  {
    id: 6,
    step: "Step 06",
    title: "Getting the Best Deal",
    description:
      "We'll help you negotiate the best terms and prepare your offer. Our goal is to secure the property at the right price and on favorable terms.",
  },
];

function StepCard({ item }: { item: Step }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = item.description.length > 80;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#1A1A1A]">
      <span className="mb-4 inline-flex w-fit rounded-full bg-[#703BF7]/10 px-3 py-1 text-xs font-semibold text-[#703BF7] dark:bg-[#703BF7]/25 dark:text-white">
        {item.step}
      </span>
      <h3 className="mb-2 text-xl font-semibold leading-snug text-gray-900 dark:text-white">
        {item.title}
      </h3>
      <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {isExpanded || !isLong
          ? item.description
          : `${item.description.substring(0, 80)}... `}
        {isLong && (
          <button
            type="button"
            onClick={() => setIsExpanded((value) => !value)}
            aria-expanded={isExpanded}
            className="ml-1 inline-block cursor-pointer text-xs font-semibold text-[#703BF7] hover:underline dark:text-[#a98bff]"
          >
            {isExpanded ? "Show less" : "Show more"}
          </button>
        )}
      </p>
    </article>
  );
}

function Home() {
  useScrollToHash();
  const navigate = useNavigate();

  const [tab, setTab] = useState<ListingTab>("all");
  const [area, setArea] = useState("");
  const [areaOptions, setAreaOptions] = useState<{ label: string; value: string }[]>([]);
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    let active = true;

    void usePropertyStore.getState().fetchLocations().then((locations) => {
      if (!active) return;
      const uniqueAreas = Array.from(
        new Set(
          locations.flatMap(({ cities }) =>
            cities.flatMap(({ areas }) => areas.map(({ area: itemArea }) => itemArea)),
          ),
        ),
      )
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b))
        .map((itemArea) => ({ label: itemArea, value: itemArea }));
      setAreaOptions(uniqueAreas);
    });

    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (tab !== "all") params.set("listing", tab);
    if (area) params.set("area", area);
    if (type) params.set("category", type);
    if (budget) params.set("maxPrice", budget);
    const query = params.toString();
    navigate(`/Properties${query ? `?${query}` : ""}`);
  };

  return (
    <div className="bg-gray-300 text-gray-900 dark:bg-black/30 dark:text-white">
      <Helmet>
        <title>RewaCiti | Your Complete Real Estate Partner</title>
        <meta
          name="description"
          content="Explore real estate opportunities with RewaCiti. Discover, rent, buy, market and manage properties while accessing professional property services and investment opportunities."
        />
        <meta
          property="og:title"
          content="RewaCiti - Real Estate Beyond Properties"
        />
        <meta
          property="og:description"
          content="Connecting people, properties and opportunities through property discovery, transactions, management and real estate services."
        />
        <meta property="og:image" content="https://rewaciti.com/images/home-hero.jpg" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://rewaciti.com/" />
      </Helmet>
      <Navbar />

      {/* Hero: full-bleed photo, dark wash, headline + search card */}
      <section
        id="hero"
        className="relative z-20 flex min-h-[460px] items-end overflow-visible sm:min-h-[520px] lg:min-h-[580px]"
      >
        <img
          src="/images/home-hero.jpg"
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/35 to-black/65" />

        <div className={`${PAGE_CONTAINER} relative z-10 pb-8 pt-16 sm:pb-12`}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gray-200">
            RewaCiti — Your Real Estate Partner
          </p>
          <h1
            style={SERIF}
            className="max-w-3xl text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          >
            Real Estate,{" "}
            <em className="font-medium text-[#B79BFF]">
              Beyond Properties.
            </em>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-gray-200">
            From property discovery and transactions to management, valuation and investment,
            RewaCiti connects you to opportunities and services across real estate.
          </p>

          <form
            onSubmit={handleSearch}
            className="relative z-30 mt-8 max-w-3xl rounded-3xl bg-white/90 p-3 shadow-xl backdrop-blur-md dark:bg-[#1A1A1A]/90 sm:p-4"
          >
            <div role="tablist" aria-label="Listing type" className="mb-3 flex gap-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                    tab === t.id
                      ? "bg-[#703BF7] text-white"
                      : "text-gray-600 hover:bg-[#9677df] hover:text-white dark:text-gray-300"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1.2fr_1fr_1fr_auto] sm:gap-0">
              <div className="sm:pr-4">
                <span className={FIELD_LABEL}>Location</span>
                <CustomDropdown
                  placeholder="Any location"
                  value={area}
                  options={areaOptions}
                  onChange={setArea}
                  buttonClassName="h-5 w-full border-0 bg-transparent p-0 text-left text-sm text-gray-900 dark:text-white"
                />
              </div>

              <div className="border-t border-gray-200 pt-3 dark:border-white/10 sm:border-l sm:border-t-0 sm:px-4 sm:pt-0">
                <span className={FIELD_LABEL}>Type</span>
                <CustomDropdown
                  placeholder="Any type"
                  value={type}
                  onChange={setType}
                  options={PROPERTY_TYPES.map((propertyType) => ({
                    label: propertyType,
                    value: propertyType,
                  }))}
                  buttonClassName="h-5 w-full border-0 bg-transparent p-0 text-left text-sm text-gray-900 dark:text-white"
                />
              </div>

              <label className="block border-t border-gray-200 pt-3 dark:border-white/10 sm:border-l sm:border-t-0 sm:px-4 sm:pt-0">
                <span className={FIELD_LABEL}>Budget (₦)</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={budget ? Number(budget).toLocaleString() : ""}
                  onChange={(e) => setBudget(e.target.value.replace(/\D/g, ""))}
                  placeholder="Any budget"
                  className={FIELD_INPUT}
                />
              </label>

              <button
                type="submit"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#703BF7] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9677df] sm:ml-2"
              >
                <FiSearch size={16} /> Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* What we do */}
      <section id="features" className="scroll-mt-24 py-14 sm:py-20">
        <div className={PAGE_CONTAINER}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {services.map((item) => (
              <Link
                key={item.text}
                to={item.to}
                className="group flex flex-col rounded-3xl border border-gray-200 bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-[#1A1A1A]"
              >
                <img
                  src={item.img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 object-contain"
                />
                <h3
                  style={SERIF}
                  className="mt-4 text-lg font-semibold leading-snug text-gray-900 dark:text-white"
                >
                  {item.text}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#703BF7] transition group-hover:gap-2.5 dark:text-brand-light">
                  Learn more <FiArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="properties" className="scroll-mt-24 bg-gray-200 py-14 dark:bg-black/50 sm:py-20">
        <PropertySection />
      </section>

      <section id="process" className="scroll-mt-24 py-14 sm:py-20">
        <div className={PAGE_CONTAINER}>
          <div className="mb-8 max-w-2xl space-y-3 sm:mb-10">
            <h2
              style={SERIF}
              className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white"
            >
              Navigating the RewaCiti Experience
            </h2>
            <p className="text-sm leading-relaxed text-gray-600 sm:text-base dark:text-gray-400">
              At RewaCiti, we've designed a straightforward process to help you find and purchase your dream property with ease. Here's a step-by-step guide to how it all works.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {stepsData.map((item) => (
              <StepCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-gray-200 py-14 dark:bg-black/50 sm:py-20">
        <FAQSection />
      </section>

      <Footer />
    </div>
  );
}

export default Home;