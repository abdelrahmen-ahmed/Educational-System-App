import { env } from '$env/dynamic/private';
import { redirect, type Actions } from '@sveltejs/kit';
import { fail, message, setError, superValidate, type SuperValidated } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { registerUserSchema, type RegisterUserSchema } from './registerValidation';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({
	form: await superValidate(zod4(registerUserSchema))
});

export const actions: Actions = {
	default: async ({ request }) => {
		const form: SuperValidated<RegisterUserSchema> = await superValidate(
			request,
			zod4(registerUserSchema)
		);

		if (!form.valid) return fail(400, { form });
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		const { confirmPassword: _, ...reqData } = form.data;

		let res: Response;
		try {
			res = await fetch(`${env.API_URL}/api/v1/auth/register`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(reqData)
			});
		} catch {
			return message(form, { type: 'error', text: 'Internal server error' }, { status: 500 });
		}

		if (!res.ok) {
			const data = await res.json();

			switch (res.status) {
				case 409:
					return setError(form, 'email', 'User already existed');
				case 400:
					return setError(form, 'email', data.meta.message);
				default:
					return message(
						form,
						{ type: 'error', text: data.meta.message },
						// eslint-disable-next-line @typescript-eslint/no-explicit-any
						{ status: res.status as any }
					);
			}
		}

		redirect(302, '/signin');
	}
};
