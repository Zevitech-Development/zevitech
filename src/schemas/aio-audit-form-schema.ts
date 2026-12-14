import { z } from "zod";

import { EmailSchemaValidator } from "@/utils/form-validators";

export const AioAuditFormSchema = z.object({
  website: z
    .string()
    .trim()
    .min(4, { message: "Please enter your website." })
    .max(200, { message: "That address is too long." }),
  email: EmailSchemaValidator,
});

export type AioAuditFormType = z.infer<typeof AioAuditFormSchema>;
