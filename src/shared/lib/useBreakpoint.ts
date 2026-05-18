"use client";

import { useMediaQuery } from "@/shared/lib/useMediaQuery";

// Project-wide breakpoints. Kept here as a single source of truth so they
// can't drift between components.
//   mobile  < 768   (phones, narrow landscape)
//   tablet  768..1023
//   desktop >= 1024
export const BREAKPOINTS = {
  mobile: 767,
  tablet: 1023,
} as const;

export interface BreakpointFlags {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  // `true` for anything below desktop — most layouts only branch on this.
  isMobileOrTablet: boolean;
}

export function useBreakpoint(): BreakpointFlags {
  const isMobile = useMediaQuery(`(max-width: ${BREAKPOINTS.mobile}px)`);
  const isTablet = useMediaQuery(
    `(min-width: ${BREAKPOINTS.mobile + 1}px) and (max-width: ${BREAKPOINTS.tablet}px)`,
  );
  const isDesktop = useMediaQuery(`(min-width: ${BREAKPOINTS.tablet + 1}px)`);
  return {
    isMobile,
    isTablet,
    isDesktop,
    isMobileOrTablet: isMobile || isTablet,
  };
}
