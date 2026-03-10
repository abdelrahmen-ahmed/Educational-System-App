import { userAddressSchema } from '$lib/validations/address';
import { userPhoneSchema } from '$lib/validations/phone';
import { z } from 'zod/v4';

export const registerUserSchema = z
	.object({
		name: z.string().min(5).max(20),
		email: z.email(),
		password: z
			.string()
			.min(6)
			.regex(/[a-z]/, 'At least 1 lowercase')
			.regex(/[A-Z]/, 'At least 1 uppercase')
			.regex(/[!@#$%^&*]/, 'At least 1 symbol')
			.regex(/(?=(.*\d){3})/, 'At least 3 numbers'),
		confirmPassword: z
			.string()
			.min(6)
			.regex(/[a-z]/, 'At least 1 lowercase')
			.regex(/[A-Z]/, 'At least 1 uppercase')
			.regex(/[!@#$%^&*]/, 'At least 1 symbol')
			.regex(/(?=(.*\d){3})/, 'At least 3 numbers'),
		phoneNumber: userPhoneSchema.optional(),
		address: userAddressSchema.optional()
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Password not matched',
		path: ['confirmPassword']
	});

export type RegisterUserSchema = z.infer<typeof registerUserSchema>;
