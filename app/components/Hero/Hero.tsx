"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

import { IoAddOutline, IoCheckmarkOutline } from "react-icons/io5";
import { Italiana } from "next/font/google";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import heroImage from "@/public/Screenshot 2026-12-11 at 21.14.50.png"
import {
  IoArrowDownOutline,
  IoSearchOutline,
  IoCloseOutline,
  IoRestaurantOutline,
} from "react-icons/io5";

import { categories, menu } from "@/app/constants/menu";
import { useCartStore } from "@/app/store/cart";

const italiana = Italiana({
  subsets: ["latin"],
  weight: "400",
});

const ContentPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const addItem = useCartStore((state) => state.addItem);
  const cartItems = useCartStore((state) => state.items);
  const ready = useCartStore((state) => state.ready);
  const filteredMenu = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("ka-GE");

    return menu.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.categoryId === selectedCategory;

      const matchesSearch =
        item.name.toLocaleLowerCase("ka-GE").includes(query) ||
        (item.description ?? "").toLocaleLowerCase("ka-GE").includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFF9F4] pt-17 text-[#48100F]">
        <section
          id="home"
          className="relative flex min-h-[480px] h-[75svh] max-h-[850px] w-full items-center justify-center overflow-hidden"
        >
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={heroImage}
              alt="Tanini restaurant"
              fill
              priority
              className="object-cover object-center"
            />
          </motion.div>

          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute inset-0 bg-linear-to-t from-[#220807]/80 via-transparent to-black/20" />

          <div className="relative z-10 flex max-w-4xl flex-col items-center px-6 text-center text-[#FFF9F4]">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-[10px] tracking-[0.5em] text-[#E2C49D] md:text-xs"
            >
              BATUMI — GEORGIA
            </motion.span>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${italiana.className} text-[clamp(80px,19vw,240px)] leading-none tracking-tight`}
              >
                TANINI
              </motion.h1>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="my-6 h-px w-20 bg-[#D4AF77]"
            />

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="max-w-xl text-xl font-medium leading-relaxed md:text-3xl"
            >
              ქართული გემო, რომელიც დაგამახსოვრდებათ
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="mt-4 max-w-sm text-sm leading-relaxed text-white/70 md:text-base"
            >
              აღმოაჩინეთ ტრადიციული ქართული სამზარეულოს გამორჩეული კერძები.
            </motion.p>

            <motion.a
              href="#menu"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              whileTap={{ scale: 0.96 }}
              className="group mt-9 flex items-center gap-5 rounded-full bg-[#FFF9F4] px-7 py-4 text-sm font-medium text-[#48100F] transition-colors hover:bg-[#D4AF77]"
            >
              მენიუს ნახვა
              <IoArrowDownOutline
                size={19}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </motion.a>
          </div>

          <span className="absolute bottom-7 left-6 hidden text-[10px] tracking-[0.3em] text-white/60 md:block">
            GEORGIAN CUISINE
          </span>

          <span className="absolute bottom-7 right-6 hidden text-[10px] tracking-[0.3em] text-white/60 md:block">
            TANINI RESTAURANT
          </span>
        </section>

        <section
          id="menu"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 md:px-10 md:py-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center text-center"
          >
            <span
              className={`${italiana.className} text-sm tracking-[0.4em] text-[#A48660]`}
            >
              DISCOVER OUR MENU
            </span>

            <h2 className="mt-4 text-3xl font-medium md:text-5xl">
              ჩვენი მენიუ
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D4AF77]" />
              <span className="size-2 rotate-45 bg-[#D4AF77]" />
              <span className="h-px w-10 bg-[#D4AF77]" />
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#48100F]/60 md:text-base">
              აირჩიეთ თქვენი საყვარელი კერძი და დატკბით ქართული სამზარეულოს
              გამორჩეული გემოთი.
            </p>
          </motion.div>

          <div className="mx-auto mt-10 flex max-w-lg items-center gap-3 rounded-full border border-[#48100F]/15 bg-white/60 px-5 transition-colors focus-within:border-[#48100F]/60">
            <IoSearchOutline size={21} className="shrink-0 text-[#48100F]/50" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="მოძებნეთ კერძი..."
              aria-label="კერძის მოძებნა"
              className="min-w-0 w-full bg-transparent py-4 text-sm outline-none placeholder:text-[#48100F]/40 [&::-webkit-search-cancel-button]:hidden"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="ძიების გასუფთავება"
                className="shrink-0 text-[#48100F]/60 hover:text-[#48100F]"
              >
                <IoCloseOutline size={22} />
              </button>
            )}
          </div>

          <div className="sticky top-17 z-30 mt-8 bg-[#FFF9F4]/95 py-4 backdrop-blur-xl">
            <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-center [&::-webkit-scrollbar]:hidden">
              {[{ id: "all", name: "ყველა" }, ...categories].map((category) => (
                <motion.button
                  key={category.id}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={selectedCategory === category.id}
                  className={`relative shrink-0 rounded-full border px-5 py-3 text-xs transition-colors md:px-6 md:text-sm ${
                    selectedCategory === category.id
                      ? "border-[#48100F] text-[#FFF9F4]"
                      : "border-[#48100F]/15 text-[#48100F] hover:border-[#48100F]/50"
                  }`}
                >
                  {selectedCategory === category.id && (
                    <motion.span
                      layoutId="active-category"
                      className="absolute inset-0 rounded-full bg-[#48100F]"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="relative z-10">{category.name}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="my-6 flex items-center justify-between border-b border-[#48100F]/10 pb-4">
            <p
              aria-live="polite"
              className="text-xs text-[#48100F]/60 md:text-sm"
            >
              ნაპოვნია {filteredMenu.length} კერძი
            </p>

            <span className="text-[10px] tracking-[0.2em] text-[#A48660]">
              TANINI MENU
            </span>
          </div>

          <motion.div
            layout
            className="relative grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredMenu.map((item, index) => (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index, 8) * 0.025,
                  }}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#48100F]/10 bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-[#48100F]/5"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-[#EDE2D8]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/15 to-transparent" />

                    <span className="absolute bottom-2 left-2 rounded-full bg-[#FFF9F4]/95 px-3 py-1.5 text-[10px] font-medium backdrop-blur-md md:bottom-3 md:left-3 md:text-xs">
                      {
                        categories.find(
                          (category) => category.id === item.categoryId,
                        )?.name
                      }
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-3 md:p-5">
                    <h3 className="text-sm font-medium leading-relaxed md:text-lg">
                      {item.name}
                    </h3>

                    {item.description && (
                      <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-[#48100F]/55 md:text-sm">
                        {item.description}
                      </p>
                    )}

                    <div className="mt-auto pt-4">
                      <div className="flex items-center justify-between border-t border-[#48100F]/10 pt-3">
                        <span className="text-lg font-semibold tabular-nums md:text-2xl">
                          {item.price.toFixed(2)} ₾
                        </span>

                        <motion.button
                          type="button"
                          disabled={!ready}
                          whileTap={{ scale: 0.85 }}
                          onClick={() => addItem(item.id)}
                          aria-label={`${item.name} — კალათაში დამატება`}
                          className="flex size-9 items-center justify-center rounded-full bg-[#48100F] text-[#FFF9F4] transition-colors hover:bg-[#682322] disabled:opacity-50 md:size-11"
                        >
                          {cartItems.some(
                            (product) => product.productId === item.id,
                          ) ? (
                            <IoCheckmarkOutline size={23} />
                          ) : (
                            <IoAddOutline size={23} />
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredMenu.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex min-h-72 flex-col items-center justify-center text-center"
            >
              <IoRestaurantOutline size={42} className="text-[#48100F]/25" />

              <h3 className="mt-5 text-lg font-medium">კერძი ვერ მოიძებნა</h3>

              <p className="mt-2 text-sm text-[#48100F]/50">
                სცადეთ სხვა საძიებო სიტყვა ან კატეგორია.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("all");
                }}
                className="mt-6 rounded-full bg-[#48100F] px-6 py-3 text-sm text-[#FFF9F4]"
              >
                ყველა კერძის ნახვა
              </button>
            </motion.div>
          )}
        </section>
      </div>
    </MotionConfig>
  );
};

export default ContentPage;
