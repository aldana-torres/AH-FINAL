import { ObjectId } from "mongodb"
import { getDB } from "../src/db.js"

export async function getAllOrganizers() {
    const db = getDB()

    return await db.collection("Organizers")
        .find()
        .toArray()
}

export async function createOrganizer(organizerData) {
    const db = getDB()

    await db.collection("Organizers").insertOne(organizerData)

    return organizerData
}

export async function getEventsByOrganizer(organizerId) {
    const db = getDB()

    return await db.collection("Events")
        .find({ organizadorId: organizerId })
        .toArray()
}

export async function getOrganizerByName(nombre) {
    const db = getDB()

    return await db.collection("Organizers")
        .findOne({
            nombre: {
                $regex: `^${nombre.trim()}$`,
                $options: "i"
            }
        })
}

export async function deleteOrganizer(id) {
    const db = getDB()

    return await db.collection("Organizers").deleteOne({
        _id: new ObjectId(id)
    })
}

export async function getOrganizerById(id) {
    const db = getDB()

    return await db.collection("Organizers")
        .findOne({ _id: new ObjectId(id) })
}

export async function updateOrganizer(id, organizerData) {
    const db = getDB()

    return await db.collection("Organizers").updateOne(
        { _id: new ObjectId(id) },
        { $set: organizerData }
    )
}
