import { auth } from "./auth";

const guestOnlyRoutes = [
    '/auth'
];

export const handleGuestOnlyRoutes = async (route: string, headers: Headers) : Promise<void> => {
    let _token: string | null = null;
    try {
        const { token } = await auth.api.getToken({
            headers: headers,
        });
        _token = token;
    }
    catch {
    }

    if (_token !== null && guestOnlyRoutes.includes(route)) {
        throw new Error
    }
}
