import { env } from '$env/dynamic/private';
import { redirect, type Actions } from '@sveltejs/kit';
import { fail, message, setError, superValidate, type SuperValidated } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import type { PageServerLoad } from './$types';
import { signinUserSchema, type SigninUserSchema } from './signinValidation';

export const load: PageServerLoad = async () => ({
	form: await superValidate(zod4(signinUserSchema))
});

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form: SuperValidated<SigninUserSchema> = await superValidate(
			request,
			zod4(signinUserSchema)
		);

		if (!form.valid) return fail(400, { form });

		let res: Response;
		try {
			res = await fetch(`${env.API_URL}/api/v1/auth/signin`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(form.data)
			});
		} catch {
			return message(form, { type: 'error', text: 'Internal server error' }, { status: 500 });
		}

		const data = await res.json();
		if (!res.ok) {
			switch (res.status) {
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

		cookies.set('access_token', data.data.access_token, {
			path: '/',
			httpOnly: true,
			secure: true,
			sameSite: 'lax',
			maxAge: 60 * 60 * 24 * 7
		});
		redirect(302, '/');
	}
};
