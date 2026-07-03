import Link from "next/link";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

type CTAButtonProps = ComponentProps<typeof Button> & {
  href?: string;
};

export function CTAButton({ href, children, ...props }: CTAButtonProps) {
  if (href) {
    return (
      <Button asChild {...props}>
        <Link href={href}>{children}</Link>
      </Button>
    );
  }

  return <Button {...props}>{children}</Button>;
}
