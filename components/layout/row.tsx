import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type RowProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  /** Classes for the inner content column (inside the rails). */
  innerClassName?: string;
  /** Draw the full-width dashed divider under this row. */
  divider?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children">;

/**
 * One horizontal band of the dashed grid: a full-viewport-width row whose
 * bottom rule spans the screen, wrapping a centred column framed by dashed rails.
 */
export function Row<T extends ElementType = "div">({
  as,
  children,
  className,
  innerClassName,
  divider = true,
  ...rest
}: RowProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component className={cn(divider && "rule-b", className)} {...rest}>
      <div className={cn("rail-x mx-auto w-full max-w-3xl px-5 sm:px-8", innerClassName)}>
        {children}
      </div>
    </Component>
  );
}
