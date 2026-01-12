import { QueryTaskRequest } from "$lib/grpc/todo";
import { getClient as getTodoClient } from "$lib/server/grpc-clients/todo.client"
import { auth } from "$lib/server/utils/auth";
import { Metadata } from "nice-grpc";
import type { PageServerLoad } from "./$types"

export const load: PageServerLoad = async ({ request }) => {
    try {
        const { token } = await auth.api.getToken({
            headers: request.headers,
        });

        console.log(token);


        const client = getTodoClient();
        const metadata = new Metadata();
        metadata.set('authorization', `Bearer ${token}`);

        const query: QueryTaskRequest = {
        };
        const data = await client.queryTask(query, {       
            metadata: metadata
        });
        const tasks = data.tasks;
        const totalPage = data.totalPage;



        return {
            tasks: tasks,
            totalPage: totalPage 
        }
    }
    catch (e) {
        console.log(e);
        return {
            tasks: [],
            totalPage: 0,
        }
    }
}
