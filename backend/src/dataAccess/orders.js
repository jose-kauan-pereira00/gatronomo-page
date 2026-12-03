import { Mongo } from '../database/mongo.js';
import { ObjectId } from 'mongodb';

const collectionName = 'orders';

export default class OrderDataAcess {
    async getOrders() {
        const result = await Mongo.db
            .collection(collectionName)
            .find()
            .toArray();

        return result;
    }


    async addOrder(orderData) {
        const result = await Mongo.db
            .collection(collectionName)
            .insertOne(orderData);

        return result;
    }

    async deleteOrder(orderID) {
        const result = await Mongo.db
            .collection(collectionName)
            .findOneAndDelete({ _id: new ObjectId(orderID) });

        return result;
    }

    async updateOrder(orderID, orderData) {
        const result = await Mongo.db
            .collection(collectionName)
            .findOneAndUpdate(
                { _id: new ObjectId(orderID) },
                { $set: orderData },
            );

        return result;
    }
}
