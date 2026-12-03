import { Mongo } from '../database/mongo.js';
import { ObjectId } from 'mongodb';

const collectionName = 'plate';

export default class plateDataAcess {
    async getplate() {
        const result = await Mongo.db
            .collection(collectionName)
            .find()
            .toArray();

        return result;
    }

    async deleteplate(plateID) {
        const result = await Mongo.db
            .collection(collectionName)
            .findOneAndDelete({ _id: new ObjectId(plateID) });

        return result;
    }

    async updateplate(plateID, plateData) {
        const result = await Mongo.db
            .collection(collectionName)
            .findOneAndUpdate(
                { _id: new ObjectId(plateID) },
                { $set: plateData },
            );

        return result;
    }
}
