import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;

type NativeButtonProps = BaseProps & {
  href?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ActionButtonProps = LinkButtonProps | NativeButtonProps;

/**
 * Aerospace CTA wrapper built directly over the official shadcn/ui Button primitive.
 */
export function ActionButton(props: ActionButtonProps) {
  const { variant = "primary", children, className } = props;
  const buttonVariant = variant === "primary" ? "default" : "outline";

  if ("href" in props && props.href !== undefined) {
    const { href, variant: _v, className: _c, children: _ch, ...rest } = props;
    return (
      <Button
        asChild
        variant={buttonVariant}
        size="lg"
        className={cn("font-medium tracking-normal", className)}
      >
        <Link href={href} {...rest}>
          {children}
        </Link>
      </Button>
    );
  }

  const {
    type = "button",
    variant: _v,
    className: _c,
    children: _ch,
    ...rest
  } = props;
  return (
    <Button
      type={type}
      variant={buttonVariant}
      size="lg"
      className={cn("font-medium tracking-normal", className)}
      {...rest}
    >
      {children}
    </Button>
  );
}
