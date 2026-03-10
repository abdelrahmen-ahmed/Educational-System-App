import { z } from 'zod/v4';

export const signinUserSchema = z.object({
	email: z.email(),
	password: z
		.string()
		.min(6)
		.regex(/[a-z]/, 'At least 1 lowercase')
		.regex(/[A-Z]/, 'At least 1 uppercase')
		.regex(/[!@#$%^&*]/, 'At least 1 symbol')
		.regex(/(?=(.*\d){3})/, 'At least 3 numbers')
});

export type SigninUserSchema = z.infer<typeof signinUserSchema>;
