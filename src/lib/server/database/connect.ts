import { MongoClient } from "mongodb";
import { MONGO_URI } from "$env/static/private";


// mongodb://<db_username>:<db_password>@<hostname>:<port>/?authSource=users
let client = new MongoClient(MONGO_URI)

export const startMongo = async () => {
    console.log("Starting mongo");
    let connection = await client.connect() 
    return connection
}

const getDb = async () => {
    return client.db();
}

export default getDb 
