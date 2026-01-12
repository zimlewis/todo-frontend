import { TodoDefinition, type TodoClient } from "$lib/grpc/todo";
import { Channel, createChannel, createClient } from "nice-grpc";

let channel: Channel;
let client: TodoClient;

export const getClient = (): TodoClient => {
    if (!client) {
        channel = createChannel("localhost:50051");
        client = createClient(TodoDefinition, channel);
    }
    return client;
}
