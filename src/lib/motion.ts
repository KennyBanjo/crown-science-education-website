/** Card hover: a small lift with a stronger shadow. The lift is skipped for reduced motion. */
export const cardHover =
  "transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_32px_-16px_rgba(28,27,29,0.35)] motion-reduce:transform-none";
