'use client';

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { motion, type Variants } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;
const DURATION = 2.3;
const SHIFT = 32;

export type RevealEffect =
  'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale-in' | 'mask';

type RevealTag = 'article' | 'div' | 'dl' | 'li' | 'p' | 'span' | 'ul';

type RevealProps = {
  as?: RevealTag;
  children: ReactNode;
  className?: string;
  delay?: number;
  effect?: RevealEffect;
  immediate?: boolean;
  interval?: number;
  once?: boolean;
  stagger?: boolean;
};

function motionTransition(delayMs: number) {
  return {
    delay: delayMs / 1000,
    duration: DURATION,
    ease: EASE,
  };
}

const resetTransition = { duration: 0 };

function effectVariants(effect: RevealEffect, delayMs: number): Variants {
  const transition = motionTransition(delayMs);

  switch (effect) {
    case 'fade-down':
      return {
        hidden: { opacity: 0, y: -SHIFT, transition: resetTransition },
        show: { opacity: 1, y: 0, transition },
      };
    case 'fade-left':
      return {
        hidden: { opacity: 0, x: -SHIFT, transition: resetTransition },
        show: { opacity: 1, x: 0, transition },
      };
    case 'fade-right':
      return {
        hidden: { opacity: 0, x: SHIFT, transition: resetTransition },
        show: { opacity: 1, x: 0, transition },
      };
    case 'scale-in':
      return {
        hidden: { opacity: 0, scale: 0.84, transition: resetTransition },
        show: { opacity: 1, scale: 1, transition },
      };
    case 'mask':
      return {
        hidden: { clipPath: 'inset(0 0 100% 0)', transition: resetTransition },
        show: { clipPath: 'inset(0 0 0% 0)', transition },
      };
    default:
      return {
        hidden: { opacity: 0, y: SHIFT, transition: resetTransition },
        show: { opacity: 1, y: 0, transition },
      };
  }
}

type NodeProps = {
  animate?: 'hidden' | 'show';
  as: RevealTag;
  children: ReactNode;
  className?: string;
  initial?: 'hidden';
  nodeRef?: Ref<HTMLElement>;
  variants: Variants;
};

function asTagRef<T extends HTMLElement>(nodeRef?: Ref<HTMLElement>) {
  return nodeRef as Ref<T> | undefined;
}

function RevealNode({ as, nodeRef, ...props }: NodeProps) {
  switch (as) {
    case 'article':
      return <motion.article ref={asTagRef(nodeRef)} {...props} />;
    case 'dl':
      return <motion.dl ref={asTagRef(nodeRef)} {...props} />;
    case 'li':
      return <motion.li ref={asTagRef(nodeRef)} {...props} />;
    case 'p':
      return <motion.p ref={asTagRef(nodeRef)} {...props} />;
    case 'span':
      return <motion.span ref={asTagRef(nodeRef)} {...props} />;
    case 'ul':
      return <motion.ul ref={asTagRef(nodeRef)} {...props} />;
    default:
      return <motion.div ref={asTagRef(nodeRef)} {...props} />;
  }
}

function useReplayInView(enabled: boolean, once: boolean) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const hasEntered = useRef(false);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }

        if (entry.isIntersecting) {
          hasEntered.current = true;
          setVisible(true);
          return;
        }

        if (once && hasEntered.current) {
          return;
        }

        setVisible(false);
      },
      { threshold: 0 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [enabled, once]);

  return { ref, visible };
}

function revealClass(className?: string) {
  return className === undefined ? 'reveal' : `reveal ${className}`;
}

type StaggerChildProps = {
  delay?: number;
  immediate?: boolean;
};

function withStagger(children: ReactNode, delay: number, interval: number, immediate: boolean) {
  return Children.map(children, (child, index) => {
    if (!isValidElement<StaggerChildProps>(child)) {
      return child;
    }

    const element = child as ReactElement<StaggerChildProps>;
    const childDelay = element.props.delay ?? 0;

    return cloneElement(element, {
      delay: delay + childDelay + index * interval,
      immediate: immediate || element.props.immediate,
    });
  });
}

export function RevealAnimation({
  as = 'div',
  children,
  className,
  delay = 0,
  effect = 'fade-up',
  immediate = false,
  interval = 100,
  once = false,
  stagger = false,
}: RevealProps) {
  const { ref, visible } = useReplayInView(!stagger && !immediate, once);

  if (stagger) {
    const Tag = as;

    return <Tag className={className}>{withStagger(children, delay, interval, immediate)}</Tag>;
  }

  const classNames = revealClass(className);

  return (
    <RevealNode
      animate={immediate || visible ? 'show' : 'hidden'}
      as={as}
      className={classNames}
      initial="hidden"
      nodeRef={ref}
      variants={effectVariants(effect, delay)}
    >
      {children}
    </RevealNode>
  );
}
