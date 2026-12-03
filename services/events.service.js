import { ObjectId } from "mongodb"
import { getDB } from "../src/db.js"

export async function getAllEvents(filters = {}) {
    const db = getDB()
    const query = {}

    if (filters.genero) {
        const genero = filters.genero.toLowerCase()

        const generos = {
            kpop: ["Kpop", "kpop", "KPOP", "K-POP"],
            rock: ["Rock", "rock", "ROCK", "INDIE ROCK"],
            pop: ["Pop", "pop", "POP"],
            indie: ["Indie", "indie", "INDIE", "Indie Rock", "indie rock", "INDIE ROCK"]
        }

        if (generos[genero]) {
            query.genero = {
                $in: generos[genero]
            }
        }
    }

    if (filters.zona) {
        query.zona = {
            $regex: filters.zona,
            $options: "i"
        }
    }

    return await db.collection("Events")
        .find(query)
        .toArray()
}

export async function getEventById(id) {
    const db = getDB()

    return await db.collection("Events")
        .findOne({ _id: new ObjectId(id) })
}

export async function createEvent(eventData) {
    const db = getDB()

    await db.collection("Events").insertOne(eventData)

    return eventData
}

export async function updateEvent(id, eventData) {
    const db = getDB()

    return await db.collection("Events").updateOne(
        { _id: new ObjectId(id) },
        { $set: eventData }
    )
}

export async function deleteEvent(id) {
    const db = getDB()

    return await db.collection("Events").deleteOne({
        _id: new ObjectId(id)
    })
}
