"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  IoAddOutline,
  IoRemoveOutline,
  IoTrashOutline,
  IoArrowBackOutline,
  IoRestaurantOutline,
  IoCart,
} from "react-icons/io5";

import { menu } from "@/app/constants/menu";
import { useCartStore } from "../store/cart";

const CartPage = () => {
  const items = useCartStore((state) => state.items);
  const ready = useCartStore((state) => state.ready);

  const increaseQuantity = useCartStore((state) => state.increaseQuantity);

  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);

  const removeItem = useCartStore((state) => state.removeItem);

  const clearCart = useCartStore((state) => state.clearCart);

  const cartItems = items.flatMap((item) => {
    const product = menu.find((product) => product.id === item.productId);

    return product ? [{ ...product, quantity: item.quantity }] : [];
  });

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const totalPrice =
    cartItems.reduce(
      (total, item) => total + Math.round(item.price * 100) * item.quantity,
      0,
    ) / 100;

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF9F4] text-[#48100F]">
        <span className="size-8 animate-spin rounded-full border-2 border-[#48100F]/15 border-t-[#48100F]" />
      </main>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#FFF9F4] px-4 pb-20 pt-28 text-[#48100F] sm:px-6 md:px-12 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/#menu"
              className="group inline-flex items-center gap-3 text-sm text-[#48100F]/60 transition-colors hover:text-[#48100F]"
            >
              <IoArrowBackOutline
                size={19}
                className="transition-transform group-hover:-translate-x-1"
              />
              მენიუში დაბრუნება
            </Link>

            <div className="mt-8 flex items-end justify-between border-b border-[#48100F]/15 pb-8">
              <div>
                <span className="text-[10px] tracking-[0.4em] text-[#A48660]">
                  TANINI — BATUMI
                </span>

                <h1 className="mt-4 text-3xl font-medium md:text-5xl">
                  თქვენი შეკვეთა
                </h1>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#48100F]/60">
                  შეადგინეთ თქვენი მენიუ და გამოთვალეთ ჯამური ღირებულება.
                </p>
              </div>

              <IoCart size={42} className="hidden text-[#48100F]/30 sm:block" />
            </div>
          </motion.div>

          {cartItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex min-h-[450px] flex-col items-center justify-center text-center"
            >
              <div className="flex size-24 items-center justify-center rounded-full bg-[#48100F]/5">
                <IoCart size={42} className="text-[#48100F]/40" />
              </div>

              <h2 className="mt-7 text-2xl font-medium">
                თქვენი კალათა ცარიელია
              </h2>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#48100F]/50">
                აღმოაჩინეთ ჩვენი მენიუ და დაამატეთ სასურველი კერძები.
              </p>

              <Link
                href="/#menu"
                className="mt-8 rounded-full bg-[#48100F] px-8 py-4 text-sm text-[#FFF9F4] transition-colors hover:bg-[#682322]"
              >
                მენიუს ნახვა
              </Link>
            </motion.div>
          ) : (
            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm text-[#48100F]/60">
                    {totalQuantity} ერთეული
                  </p>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="flex items-center gap-2 text-xs text-[#48100F]/50 transition-colors hover:text-red-700"
                  >
                    <IoTrashOutline size={17} />
                    გასუფთავება
                  </button>
                </div>

                <motion.div layout className="flex flex-col gap-4">
                  <AnimatePresence initial={false}>
                    {cartItems.map((item) => (
                      <motion.article
                        layout
                        key={item.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{
                          opacity: 0,
                          x: -30,
                          scale: 0.97,
                        }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4 rounded-2xl border border-[#48100F]/10 bg-white p-3 sm:gap-6 sm:p-5"
                      >
                        <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-[#48100F]/5 sm:size-36">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="(max-width: 639px) 96px, 144px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h2 className="text-sm font-medium leading-relaxed sm:text-lg">
                                {item.name}
                              </h2>

                              <p className="mt-1 text-xs text-[#48100F]/50 sm:text-sm">
                                {item.price.toFixed(2)} ₾ / ერთეული
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`${item.name} — წაშლა`}
                              className="shrink-0 p-1 text-[#48100F]/35 transition-colors hover:text-red-700"
                            >
                              <IoTrashOutline size={19} />
                            </button>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center rounded-full border border-[#48100F]/15">
                              <button
                                type="button"
                                onClick={() => decreaseQuantity(item.id)}
                                aria-label={`${item.name} — რაოდენობის შემცირება`}
                                className="flex size-9 items-center justify-center rounded-full transition-colors hover:bg-[#48100F]/5"
                              >
                                <IoRemoveOutline size={19} />
                              </button>

                              <span className="min-w-7 text-center text-sm font-medium tabular-nums">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() => increaseQuantity(item.id)}
                                aria-label={`${item.name} — რაოდენობის გაზრდა`}
                                className="flex size-9 items-center justify-center rounded-full transition-colors hover:bg-[#48100F]/5"
                              >
                                <IoAddOutline size={19} />
                              </button>
                            </div>

                            <span className="text-lg font-semibold tabular-nums sm:text-2xl">
                              {(item.price * item.quantity).toFixed(2)} ₾
                            </span>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>

              <motion.aside
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="rounded-3xl bg-[#48100F] p-6 text-[#FFF9F4] md:p-8 lg:sticky lg:top-28"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.3em] text-[#D4AF77]">
                    TANINI
                  </span>

                  <IoRestaurantOutline size={24} className="text-[#D4AF77]" />
                </div>

                <h2 className="mt-8 text-2xl font-medium">შეკვეთის შეჯამება</h2>

                <div className="mt-8 flex flex-col gap-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between gap-4 text-sm"
                    >
                      <span className="text-[#FFF9F4]/65">
                        {item.name} × {item.quantity}
                      </span>

                      <span className="shrink-0 tabular-nums">
                        {(item.price * item.quantity).toFixed(2)} ₾
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#FFF9F4]/20 pt-5 text-sm">
                  <span className="text-[#FFF9F4]/60">საერთო რაოდენობა</span>

                  <span>{totalQuantity}</span>
                </div>

                <div
                  aria-live="polite"
                  className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#FFF9F4]/20 pt-6"
                >
                  <span className="text-sm">ჯამური ღირებულება</span>

                  <motion.span
                    key={totalPrice}
                    initial={{ opacity: 0.5, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-medium tabular-nums md:text-4xl"
                  >
                    {totalPrice.toFixed(2)} ₾
                  </motion.span>
                </div>

                <Link
                  href="/#menu"
                  className="mt-8 flex w-full items-center justify-center rounded-full bg-[#FFF9F4] px-6 py-4 text-sm font-medium text-[#48100F] transition-colors hover:bg-[#D4AF77]"
                >
                  კერძების დამატება
                </Link>

                <p className="mt-5 text-center text-xs leading-relaxed text-[#FFF9F4]/50">
                  კალათა განკუთვნილია მხოლოდ ღირებულების გამოსათვლელად. შეკვეთის
                  გასაფორმებლად მიმართეთ მიმტანს.
                </p>
              </motion.aside>
            </div>
          )}
        </div>
      </main>
    </MotionConfig>
  );
};

export default CartPage;
