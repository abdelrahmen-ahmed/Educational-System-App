import z from 'zod';

export const userPhoneSchema = z.object({
	type: z.enum(['MOBILE', 'HOME', 'WORK']),
	countryCode: z.string().min(5).max(10),
	number: z.string().min(10).max(30)
});

export type UserPhoneSchema = z.infer<typeof userPhoneSchema>;
