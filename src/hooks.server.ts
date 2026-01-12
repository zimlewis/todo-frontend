import { startMongo } from "$lib/server/database/connect"
import type { Handle, ServerInit } from "@sveltejs/kit";
import { auth } from "$lib/server/utils/auth";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from '$app/environment'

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
    try {
        const headers = event.request.headers;
        const { token } = await auth.api.getToken({
            headers: headers,
        });

        event.locals.authToken = token ?? null;
    }
    catch (e) {
        console.error(e);
    }


    return svelteKitHandler({ event, resolve, auth, building });
}

