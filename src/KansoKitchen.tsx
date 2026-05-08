'use client';

import { useState } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────

type Recipe = {
  id: number;
  title: string;
  desc: string;
  time: string;
  tag: string;
  bg: string;
};

type Category = {
  name: string;
  count: number;
};

type StartItem = {
  label: string;
  title: string;
  desc: string;
};

const RECIPES: Recipe[] = [
  {
    id: 1,
    title: 'Crispy Gnocchi Upgrade',
    desc: 'Pan-fried until golden, finished with brown butter and sage.',
    time: '15 min',
    tag: 'Pasta',
    bg: '#fdf6ec',
  },
  {
    id: 2,
    title: 'Weeknight Fried Rice Lift',
    desc: 'Frozen rice, properly revived with a measured approach.',
    time: '20 min',
    tag: 'Rice & Grains',
    bg: '#f4f3ef',
  },
  {
    id: 3,
    title: 'Orange Chicken, Done Better',
    desc: 'All the convenience of a shortcut — considerably more restrained.',
    time: '25 min',
    tag: 'Proteins',
    bg: '#fdf1e8',
  },
  {
    id: 4,
    title: 'Ravioli with Lemon and Greens',
    desc: 'Refrigerated pasta brightened with citrus and wilted greens.',
    time: '12 min',
    tag: 'Pasta',
    bg: '#eff4ef',
  },
  {
    id: 5,
    title: 'Soup to Supper',
    desc: 'A canned soup that earns a proper bowl and a seat at the table.',
    time: '18 min',
    tag: 'Quick Upgrades',
    bg: '#eef2f7',
  },
  {
    id: 6,
    title: 'Freezer Aisle Date Night',
    desc: 'Two frozen items, plated into something worth sitting down for.',
    time: '30 min',
    tag: 'Quick Upgrades',
    bg: '#f5eff2',
  },
];

const CHIPS = ['Gnocchi', 'Fried Rice', 'Orange Chicken', 'Ravioli', 'Soup'];

const CATEGORIES: Category[] = [
  { name: 'Pasta',         count: 14 },
  { name: 'Rice & Grains', count: 9  },
  { name: 'Proteins',      count: 11 },
  { name: 'Quick Upgrades', count: 17 },
];

const START_HERE: StartItem[] = [
  {
    label: 'Begin',
    title: 'Best First Recipes',
    desc: 'New to the site? Start here. Simple upgrades that make an immediate difference.',
  },
  {
    label: 'Fast',
    title: '20-Minute Upgrades',
    desc: 'Meals that come together quickly without sacrificing any intention.',
  },
  {
    label: 'Popular',
    title: "Trader Joe's Favorites",
    desc: "The most-returned recipes on the site — all built around TJ's staples.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Header
// ─────────────────────────────────────────────────────────────────────────────

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-stone-50/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-6 h-[60px] flex items-center justify-between">

        <span className="font-editorial text-[1.05rem] tracking-wide text-stone-900 select-none">
          Kanso Kitchen
        </span>

        <nav className="hidden md:flex items-center gap-8 text-sm text-stone-500">
          <a href="#" className="hover:text-stone-900 transition-colors duration-150">Recipes</a>
          <a href="#" className="hover:text-stone-900 transition-colors duration-150">About</a>
          <a href="#" className="hover:text-stone-900 transition-colors duration-150">Start Here</a>
        </nav>

        <button className="hidden md:block border border-stone-800 text-stone-800 text-[0.68rem] tracking-widest uppercase px-4 py-2 hover:bg-stone-900 hover:text-white transition-colors duration-150">
          Browse Recipes
        </button>

        <button className="md:hidden text-xs tracking-widest uppercase text-stone-600">
          Menu
        </button>

      </div>
    </header>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Hero
// ─────────────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-12 pb-14 md:pt-16 md:pb-20 border-b border-stone-200">
      <div className="max-w-2xl">

        <p className="text-[0.62rem] tracking-[0.22em] uppercase text-stone-400 mb-8">
          Simple ingredients · Better meals
        </p>

        <h1 className="font-editorial text-[2.6rem] md:text-[3.6rem] lg:text-[4.2rem] text-stone-900 leading-[1.06] tracking-[-0.02em] mb-6 font-normal">
          Thoughtful upgrades<br />
          for simple meals.
        </h1>

        <p className="text-[1.05rem] md:text-[1.12rem] text-stone-500 leading-[1.72] mb-8 max-w-lg font-light">
          Turn everyday ingredients into something better.
        </p>

        <div className="flex flex-wrap gap-4 mb-8">
          <button className="bg-stone-900 text-white text-[0.68rem] tracking-widest uppercase px-6 py-3 hover:bg-stone-700 transition-colors duration-150">
            Explore Recipes
          </button>
          <button className="border border-stone-300 text-stone-600 text-[0.68rem] tracking-widest uppercase px-6 py-3 hover:border-stone-600 hover:text-stone-900 transition-colors duration-150">
            See How It Works
          </button>
        </div>

        <p className="text-[0.75rem] text-stone-400 leading-relaxed max-w-sm">
          Many recipes begin with familiar grocery staples, including items from Trader Joe's.
        </p>

      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Search / Discovery
// ─────────────────────────────────────────────────────────────────────────────

function SearchDiscovery() {
  const [query, setQuery]   = useState('');
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="bg-white border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <div className="max-w-lg">

          <p className="text-[0.62rem] tracking-[0.22em] uppercase text-stone-400 mb-3">
            Find a recipe
          </p>
          <h2 className="font-editorial text-[1.7rem] md:text-[2rem] text-stone-900 font-normal mb-8">
            What did you buy?
          </h2>

          {/* Search input */}
          <div className="flex items-center pb-3 mb-8 border-b border-stone-300 focus-within:border-stone-700 transition-colors duration-150">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search an ingredient or product…"
              className="flex-1 bg-transparent text-stone-900 text-[0.95rem] placeholder:text-stone-400 focus:outline-none pr-3 font-light"
            />
            <svg
              className="w-4 h-4 text-stone-400 flex-shrink-0"
              fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth={1.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </div>

          {/* Suggestion chips */}
          <div className="flex flex-wrap gap-2">
            {CHIPS.map(chip => (
              <button
                key={chip}
                onClick={() => setActive(active === chip ? null : chip)}
                className={`text-[0.8rem] px-4 py-2 border transition-colors duration-150 ${
                  active === chip
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-900'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Recipe Card
// ─────────────────────────────────────────────────────────────────────────────

function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <a href="#" className="group block">
      {/* Image placeholder */}
      <div
        className="w-full aspect-[4/3] mb-4 relative overflow-hidden"
        style={{ backgroundColor: recipe.bg }}
      >
        <span className="absolute bottom-3 left-3 text-[0.6rem] tracking-[0.16em] uppercase text-stone-400">
          {recipe.tag}
        </span>
      </div>

      {/* Text */}
      <h3 className="font-editorial text-[1rem] text-stone-900 mb-1.5 leading-snug group-hover:text-stone-500 transition-colors duration-150">
        {recipe.title}
      </h3>
      <p className="text-[0.8rem] text-stone-500 leading-relaxed mb-2.5">
        {recipe.desc}
      </p>
      <span className="text-[0.72rem] text-stone-400 tracking-wide">
        {recipe.time}
      </span>
    </a>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Featured Recipes
// ─────────────────────────────────────────────────────────────────────────────

function FeaturedRecipes() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 border-b border-stone-200">

      <div className="flex items-end justify-between pb-7 mb-10 border-b border-stone-100">
        <div>
          <p className="text-[0.62rem] tracking-[0.22em] uppercase text-stone-400 mb-2">
            Start with something simple
          </p>
          <h2 className="font-editorial text-[1.7rem] md:text-[2rem] text-stone-900 font-normal">
            Featured recipes
          </h2>
        </div>
        <a
          href="#"
          className="text-[0.68rem] tracking-widest uppercase text-stone-400 hover:text-stone-900 transition-colors duration-150 hidden md:block"
        >
          View all
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
        {RECIPES.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      <div className="mt-10 md:hidden">
        <a href="#" className="text-[0.68rem] tracking-widest uppercase text-stone-400 hover:text-stone-900 transition-colors">
          View all recipes
        </a>
      </div>

    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Categories
// ─────────────────────────────────────────────────────────────────────────────

function Categories() {
  return (
    <section className="bg-stone-50 border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-6 py-14 md:py-20">

        <p className="text-[0.62rem] tracking-[0.22em] uppercase text-stone-400 mb-2">
          Browse
        </p>
        <h2 className="font-editorial text-[1.7rem] md:text-[2rem] text-stone-900 font-normal mb-8">
          By type
        </h2>

        <div className="divide-y divide-stone-200">
          {CATEGORIES.map(cat => (
            <a
              key={cat.name}
              href="#"
              className="flex items-center justify-between py-5 group"
            >
              <span className="font-editorial text-[1.15rem] md:text-[1.45rem] text-stone-800 group-hover:text-stone-500 transition-colors duration-150">
                {cat.name}
              </span>
              <div className="flex items-center gap-6">
                <span className="text-[0.75rem] text-stone-400 tracking-wide hidden sm:block">
                  {cat.count} recipes
                </span>
                <span className="text-stone-300 group-hover:text-stone-500 group-hover:translate-x-1 transition-all duration-150">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Start Here
// ─────────────────────────────────────────────────────────────────────────────

function StartHere() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-14 md:py-20 border-b border-stone-200">

      <p className="text-[0.62rem] tracking-[0.22em] uppercase text-stone-400 mb-2">
        New here?
      </p>
      <h2 className="font-editorial text-[1.7rem] md:text-[2rem] text-stone-900 font-normal mb-8">
        Start here
      </h2>

      {/* Three cards separated by 1px dividers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-stone-200">
        {START_HERE.map(item => (
          <a
            key={item.title}
            href="#"
            className="group bg-stone-50 p-7 md:p-8 hover:bg-white transition-colors duration-150 block"
          >
            <span className="text-[0.6rem] tracking-[0.2em] uppercase text-stone-400 block mb-5">
              {item.label}
            </span>
            <h3 className="font-editorial text-[1.02rem] text-stone-900 mb-3 group-hover:text-stone-500 transition-colors duration-150 leading-snug">
              {item.title}
            </h3>
            <p className="text-[0.8rem] text-stone-500 leading-relaxed">
              {item.desc}
            </p>
          </a>
        ))}
      </div>

    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Philosophy
// ─────────────────────────────────────────────────────────────────────────────

function Philosophy() {
  return (
    <section className="bg-stone-900">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="max-w-xl">

          <p className="text-[0.62rem] tracking-[0.22em] uppercase text-stone-500 mb-6">
            The idea
          </p>
          <h2 className="font-editorial text-[1.7rem] md:text-[2rem] text-white font-normal mb-6 leading-snug">
            Simple ingredients.<br />Thoughtful upgrades.
          </h2>

          <p className="text-stone-400 text-[0.88rem] leading-[1.82] mb-4 font-light">
            Kanso Kitchen is built around a single idea: most grocery products are better than
            they're given credit for. With a little technique, the right combinations, and a
            measured approach, everyday ingredients become meals worth sitting down for.
          </p>
          <p className="text-stone-500 text-[0.88rem] leading-[1.82] font-light">
            No elaborate techniques. No rare ingredients. Just a clearer way of thinking
            about what's already in your kitchen.
          </p>

        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-stone-900 border-t border-stone-800">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

        <div>
          <span className="font-editorial text-white text-[1rem] block mb-1">
            Kanso Kitchen
          </span>
          <span className="text-stone-500 text-[0.75rem] tracking-wide">
            Everyday ingredients, applied with intention.
          </span>
        </div>

        <nav className="flex gap-6 text-[0.68rem] tracking-widest uppercase text-stone-500">
          <a href="#" className="hover:text-stone-300 transition-colors duration-150">Recipes</a>
          <a href="#" className="hover:text-stone-300 transition-colors duration-150">About</a>
          <a href="#" className="hover:text-stone-300 transition-colors duration-150">Contact</a>
        </nav>

      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function KansoKitchen() {
  return (
    <div className="bg-stone-50 text-stone-900 min-h-screen font-sans">
      <Header />
      <main>
        <Hero />
        <SearchDiscovery />
        <FeaturedRecipes />
        <Categories />
        <StartHere />
        <Philosophy />
      </main>
      <Footer />
    </div>
  );
}
