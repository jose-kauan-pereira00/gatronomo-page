import { Mongo } from '../database/mongo.js';
import { ObjectId } from 'mongodb';

const collectionName = 'plates';

export default class PlateDataAcess {
    async getPlates() {
        const result = await Mongo.db
            .collection(collectionName)
            .find()
            .toArray();

        return result;
    }

    async getAvaliblePlates() {
        const result = await Mongo.db
            .collection(collectionName)
            .find({ available: true })
            .toArray();

        return result;
    }

    async addPlate(plateData) {
        const result = await Mongo.db
            .collection(collectionName)
            .insertOne(plateData);

        return result;
    }

    async deletePlate(plateID) {
        const result = await Mongo.db
            .collection(collectionName)
            .findOneAndDelete({ _id: new ObjectId(plateID) });

        return result;
    }

    async updatePlate(plateID, plateData) {
        const result = await Mongo.db
            .collection(collectionName)
            .findOneAndUpdate(
                { _id: new ObjectId(plateID) },
                { $set: plateData },
            );

        return result;
    }
}
