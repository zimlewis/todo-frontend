import { auth } from "./auth";

const protectedRoutes = [
    '/task',
    '/test/[varaible]'
];

export const getAuthToken = async (route: string, headers: Headers): Promise<string> => {
    try {
        const { token } = await auth.api.getToken({
            headers: headers,
        });

        return token;
    }
    catch {
        if (protectedRoutes.includes(route)) {
            throw new Error
        }
        return '';
    }
}
