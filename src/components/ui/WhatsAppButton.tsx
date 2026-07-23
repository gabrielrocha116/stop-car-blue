"use client";

import { MessageCircle } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/MagneticButton";
import { site, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export function WhatsAppButton({
  message,
  label = "Falar no WhatsApp",
  className,
  size = "default",
  magnetic = true,
}: {
  message?: string;
  label?: string;
  className?: string;
  size?: ButtonProps["size"];
  magnetic?: boolean;
}) {
  const content = (
    <Button asChild variant="whatsapp" size={size} className={cn(className)}>
      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} — ${site.name}`}
      >
        <MessageCircle className="size-5" strokeWidth={2.4} />
        {label}
      </a>
    </Button>
  );

  if (!magnetic) return content;
  return <Magnetic strength={0.25}>{content}</Magnetic>;
}
