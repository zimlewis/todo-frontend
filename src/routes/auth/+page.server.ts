import type { Actions } from './$types';
import authClient from '$lib/client/utils/auth-client';

export const actions = {
	login: async ({ request }) => {
        const form = await request.formData();
        const username = form.get("username");
        const password = form.get("password");

	},
	register: async ({ request }) => {
	}
} satisfies Actions;
