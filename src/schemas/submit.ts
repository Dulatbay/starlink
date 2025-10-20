import {z} from "zod";

export type SubmitValues = z.infer<ReturnType<typeof createSubmitSchema>>;

export const createSubmitSchema = (messages: {
    nameMin: string;
    nameMax: string;
    phoneFormat: string;
    commentMax: string;
}) =>
    z.object({
        name: z
            .string()
            .trim()
            .min(2, messages.nameMin)
            .max(50, messages.nameMax),
        phone: z
            .string()
            .transform((val) => val.replace(/\D/g, ""))
            .refine((val) => val.length === 11 && val.startsWith("7"), {
                message: messages.phoneFormat,
            })
            .transform((val) => {
                return `+7 (${val.slice(1, 4)}) ${val.slice(4, 7)}-${val.slice(
                    7,
                    9
                )}-${val.slice(9, 11)}`;
            }),
        comment: z
            .string()
            .trim()
            .max(300, messages.commentMax)
            .optional(),
    });
