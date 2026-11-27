"use client";

import { ReactNode } from "react";
import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { Button } from "./button-link";
import { cardClasses } from "./card";
import { cn } from "@/lib/utils";

type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: ReactNode;
  /** Label of the single dismiss button. */
  actionLabel?: string;
  /** Optional icon shown above the title, drawn in the studio accent colour. */
  icon?: ReactNode;
};

/**
 * The studio's confirmation pop-up: a rounded white card over a dimmed, blurred page,
 * styled like the other cards and buttons rather than the stock shadcn dialog.
 */
export function Modal({ open, onOpenChange, title, description, actionLabel = "OK", icon }: ModalProps) {
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-[60] bg-studio-ink/50 backdrop-blur-sm data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 motion-reduce:animate-none" />
        <AlertDialog.Content
          className={cn(
            cardClasses({ radius: "card", padding: "xl", elevated: true }),
            "fixed left-1/2 top-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-[30rem] -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-4 shadow-[0_32px_80px_-24px_rgb(14_40_93/0.45)] duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 motion-reduce:animate-none"
          )}
        >
          {icon && (
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-studio-ice text-studio-blue [&>svg]:h-6 [&>svg]:w-6"
            >
              {icon}
            </span>
          )}
          <AlertDialog.Title className="font-display text-card font-medium text-studio-navy">{title}</AlertDialog.Title>
          <AlertDialog.Description className="text-[16px] leading-relaxed text-studio-muted">
            {description}
          </AlertDialog.Description>
          <AlertDialog.Action asChild>
            <Button className="mt-2 w-full sm:w-auto">{actionLabel}</Button>
          </AlertDialog.Action>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
