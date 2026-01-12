import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import getDb from "../database/connect";
import { jwt } from "better-auth/plugins";

export const auth = betterAuth({
    database: mongodbAdapter(await getDb()),
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false
    },
    plugins: [jwt({
        jwt: {
            audience: "grpc-services",
            issuer: "http://localhost:5173",
        }
    })],
})
