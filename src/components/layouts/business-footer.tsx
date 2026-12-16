"use client";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { nonRefundablePolicy } from "@/content/legal/non-refundable-policy";
import { BusinessFooterProps } from "@/interfaces/logo-landing-interface";

function BusinessFooter({ description }: BusinessFooterProps) {

  return (
    <footer className="py-8 bg-secondary-background">
      <div className="layout-standard flex flex-col gap-2">
        <p className="text-center text-sm text-muted-foreground font-semibold">
          Copyright © 2025 Zevitech All Rights Reserved.
        </p>
        <p className="text-center md:text-sm text-xs text-muted-foreground">
          {description}
        </p>
        <div className="text-center mt-2">
          <Dialog>
            <DialogTrigger asChild>
              <span className="text-xs text-primary hover:underline cursor-pointer">
                Non-Refundable Policy
              </span>
            </DialogTrigger>
            <DialogContent className="max-w-[320px] sm:max-w-[425px] md:max-w-2xl lg:max-w-3xl max-h-[80vh] rounded-lg overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Zevitech Privacy Policies</DialogTitle>
                <DialogDescription className="text-paragraph font-medium">
                  Please read our privacy policies carefully.
                </DialogDescription>
              </DialogHeader>
              <div className="text-sm text-paragraph whitespace-pre-line p-4">
                {nonRefundablePolicy.body}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </footer>
  );
}

export default BusinessFooter;
