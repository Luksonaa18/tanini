"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { IoCart } from "react-icons/io5";
import { useCartStore } from "@/app/store/cart";

const CartButton = () => {
  const items = useCartStore((state) => state.items);

  const quantity = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <Link
      href="/cart"
      aria-label={`კალათა — ${quantity} ერთეული`}
      className="relative flex size-11 items-center justify-center"
    >
      <IoCart size={25} />

      {quantity > 0 && (
        <motion.span
          key={quantity}
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400 }}
          className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4AF77] px-1 text-[10px] font-semibold text-[#48100F]"
        >
          {quantity}
        </motion.span>
      )}
    </Link>
  );
};

export default CartButton;
