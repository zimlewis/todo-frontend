import type { Actions } from "@sveltejs/kit";
import { getClient as getTodoClient } from "$lib/server/grpc-clients/todo.client"
import { Metadata } from "nice-grpc";
import { type NewTaskRequest } from "$lib/grpc/todo";
import type { PageServerLoad } from "../$types";

export const load: PageServerLoad = async ({ locals }) => {
    try {
        const client = getTodoClient();
        const metatdata = new Metadata();
        metatdata.set('authorization', `Bearer ${locals.authToken}`);

        const response = await client.queryTask({
        }, {
            metadata: metatdata
        });

        return {
            tasks: response.tasks,
        }
    }
    catch (e) {

    }
}

export const actions = {
    deleteTask: async ({ request, locals }) => {
        try {
            const form = await request.formData();
            const taskID = form.get('taskID') as string;

            const token = locals.authToken;

            const client = getTodoClient();
            const metadata = new Metadata();
            metadata.set('authorization', `Bearer ${token}`);

            await client.deleteTask({
                id: taskID
            }, {
                metadata: metadata
            });

            console.log(taskID);
        }
        catch (e) {
            console.error(e);
        }
    },
    addTask: async ({ request, locals }) => {

        try {
            const form = await request.formData();
            const title = form.get("title") as string;

            const token = locals.authToken;


            const client = getTodoClient();
            const metadata = new Metadata();
            metadata.set('authorization', `Bearer ${token}`);

            const requestBody: NewTaskRequest = {
                title: title,
            }


            const response = await client.newTask(requestBody, {
                metadata: metadata
            });
            console.log(response);
        }
        catch (e) {
            console.log(e);
        }
    },

    setComplete: async ({ request, locals }) => {
        try {
            const form = await request.formData();
            const taskID = form.get('taskID') as string;
            const completed: boolean = (form.get('completed') as string) === 'true';

            const metadata = new Metadata();
            metadata.set('authorization', `Bearer ${ locals.authToken }`);

            const client = getTodoClient();
            
            await client.setTaskCompleted({
                id: taskID,
                completed: completed
            }, { metadata: metadata });
        }
        catch (e) {
            console.log(e);
        }
    }
} satisfies Actions;
