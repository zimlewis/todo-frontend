import { TodoDefinition, type TodoClient } from "$lib/grpc/todo";
import { Channel, createChannel, createClient } from "nice-grpc";
import { GRPC_SERVER } from "$env/static/private";

let channel: Channel;
let client: TodoClient;

export const getClient = (): TodoClient => {
    if (!client) {
        channel = createChannel(GRPC_SERVER);
        client = createClient(TodoDefinition, channel);
    }
    return client;
}
