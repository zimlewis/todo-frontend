import { startMongo } from "$lib/server/database/connect"
import { redirect, type Handle, type ServerInit } from "@sveltejs/kit";
import { auth } from "$lib/server/utils/auth";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from '$app/environment'
import { getAuthToken } from "$lib/server/utils/protected-routes";
import { handleGuestOnlyRoutes } from "$lib/server/utils/guest-only-route";

export const init: ServerInit = async () => {
    try {
        await startMongo();
        console.log("Started mongo");
    }
    catch (e) {
        console.error(e);
    }
};

export const handle: Handle = async ({ event, resolve }) => {
    const headers = event.request.headers;
    const route = event.route.id ?? '';

    try {
        const token = await getAuthToken(route, headers);

        event.locals.authToken = token;
    }
    catch {
        redirect(302, '/auth');
    }

    try {
        await handleGuestOnlyRoutes(route, headers);
    }
    catch {
        redirect(302, '/task');
    }


    return svelteKitHandler({ event, resolve, auth, building });
}

