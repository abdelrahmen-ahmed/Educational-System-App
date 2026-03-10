import z from 'zod';

export const userAddressSchema = z.object({
	country: z.string().min(3).max(30),
	city: z.string().min(3).max(30),
	street: z.string().min(3).max(30),
	homeNumber: z.string().min(3).max(10)
});

export type UserAddressSchema = z.infer<typeof userAddressSchema>;
