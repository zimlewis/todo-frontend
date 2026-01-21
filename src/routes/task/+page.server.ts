import { error, redirect, type Actions } from "@sveltejs/kit";
import { getClient as getTodoClient } from "$lib/server/grpc-clients/todo.client"
import { ClientError, Metadata, Status } from "nice-grpc";
import { type NewTaskRequest } from "$lib/grpc/todo";
import type { PageServerLoad } from "../$types";
import { fail } from "node:assert";

export const load: PageServerLoad = async ({ locals, url }) => {
    try {
        const page = Number(url.searchParams.get('page') ?? '1');
        const size = Number(url.searchParams.get('size') ?? '10');
        const search = url.searchParams.get('search');
        const completed: boolean | undefined = 
            url.searchParams.get('completed') === null ? undefined : 
            url.searchParams.get('completed') === 'true';

        const client = getTodoClient();
        const metatdata = new Metadata();
        if (!locals.authToken) {
            throw new ClientError('', Status.UNAUTHENTICATED, '');
        }
        metatdata.set('authorization', `Bearer ${locals.authToken}`);

        const response = await client.queryTask({
            completed: completed,
            page: page,
            size: size,
            title: search ?? undefined
        }, {
            metadata: metatdata
        });

        return {
            tasks: response.tasks,
        }
    }
    catch (e) {

        if (e instanceof ClientError) {
            if (e.code == Status.UNAUTHENTICATED) {
                redirect(302, '/auth');
            }

            error(500, {
                code: e.code,
                message: e.message,
                type: 'error'
            })
        }
        else {
            error(500, {
                message: 'unkown error',
                code: 10,
                type: 'error'
            })
        }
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

        }
        catch (e) {
            if (e instanceof ClientError) {
                if (e.code == Status.UNAUTHENTICATED) {
                    redirect(302, '/auth');
                }
                error(500, {
                    code: e.code,
                    message: e.message,
                    type: 'error'
                })
            }
            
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
            if (e instanceof ClientError) {
                if (e.code == Status.UNAUTHENTICATED) {
                    redirect(302, '/auth');
                }
                error(500, {
                    code: e.code,
                    message: e.message,
                    type: 'error'
                })
            }
            fail(`Cannot add task: `);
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
            if (e instanceof ClientError) {
                if (e.code == Status.UNAUTHENTICATED) {
                    redirect(302, '/auth');
                }
                error(500, {
                    code: e.code,
                    message: e.message,
                    type: 'error'
                })
            }
            fail(`Cannot change task completed state: `);
        }
    }
} satisfies Actions;
