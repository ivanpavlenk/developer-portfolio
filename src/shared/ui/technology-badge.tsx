'use client';

import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import type { Technology } from '@/shared/config';

const EASE = [0.22, 1, 0.36, 1] as const;
const DEFAULT_HEIGHT = 36;
const DEFAULT_TEXT_SIZE = 13;

type TechnologyBadgeProps = {
  technology: Technology;
  index: number;
  height?: number;
  textSize?: number;
};

function markColor(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max + min) / 2 / 255;
  const chroma = (max - min) / 255;

  if (lightness < 0.2 && chroma < 0.08) {
    return '#ffffff';
  }

  return hex;
}

export function TechnologyBadge({
  technology,
  index,
  height = DEFAULT_HEIGHT,
  textSize = DEFAULT_TEXT_SIZE,
}: TechnologyBadgeProps) {
  const Icon = technology.icon;
  const color = markColor(technology.color);
  const style: CSSProperties = {
    height,
    fontSize: textSize,
  };

  return (
    <motion.li
      className="reveal"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: EASE }}
    >
      <span
        className="inline-flex cursor-default items-center gap-2 rounded-full border border-line bg-surface px-4 leading-none whitespace-nowrap text-text"
        style={style}
      >
        {Icon ? <Icon aria-hidden="true" color={color} size={18} /> : null}
        {technology.name}
      </span>
    </motion.li>
  );
}
