import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;

const client = new MongoClient(uri);

let db;

export const connectDB = async () => {
    try {
        await client.connect();

        db = client.db("AH20232CP1");

        console.log("MongoDB conectado");
    } catch (error) {
    console.error("Error al conectar con MongoDB:", error);
    throw error;
    }
};

export const getDB = () => {
    if (!db) {
        throw new Error("La base de datos no está conectada");
    }

    return db;
};