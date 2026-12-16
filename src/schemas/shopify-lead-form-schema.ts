import { z } from "zod";

import { EmailSchemaValidator } from "@/utils/form-validators";

export const ShopifyLeadContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name." })
    .max(80, { message: "That name is too long." }),
  email: EmailSchemaValidator,
  phone: z
    .string()
    .trim()
    .max(30, { message: "That number is too long." })
    .refine((val) => val === "" || /^[+()\d\s-]{7,}$/.test(val), {
      message: "Enter a valid phone number, or leave it empty.",
    }),
  whatsapp: z.boolean(),
});

export type ShopifyLeadContactType = z.infer<typeof ShopifyLeadContactSchema>;

const requiredChoice = (message: string) => z.string().min(1, { message });

export const ShopifyProjectFormSchema = ShopifyLeadContactSchema.extend({
  need: requiredChoice("Pick what you need to continue."),
  business: requiredChoice("Pick what you sell."),
  size: requiredChoice("Pick a rough number of products."),
  website: z.string().trim().max(200, { message: "That link is too long." }),
  features: z.array(z.string()),
  budget: requiredChoice("Pick a budget range so we can match a package."),
  timeline: requiredChoice("Pick when you'd like to launch."),
});

export type ShopifyProjectFormType = z.infer<typeof ShopifyProjectFormSchema>;

export interface ShopifyLeadFormType extends ShopifyLeadContactType {
  need: string;
  business: string;
  website: string;
  size: string;
  features: string[];
  budget: string;
  timeline: string;
  selectedPackage: string;
  tracking: Record<string, string>;
}
