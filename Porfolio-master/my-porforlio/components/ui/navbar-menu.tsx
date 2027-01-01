"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface MenuItemProps {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  href: string;
}

export const MenuItem = ({ setActive, active, item, href }: MenuItemProps) => {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative">
      <Link href={href}>
        <motion.p
          transition={{ duration: 0.3 }}
          className="color-voxio cursor-pointer text-black hover:opacity-[0.9] dark:text-white"
        >
          {item}
        </motion.p>
      </Link>
    </div>
  );
};
