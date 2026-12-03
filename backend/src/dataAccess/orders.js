import { Mongo } from '../database/mongo.js';
import { ObjectId } from 'mongodb';

const collectionName = 'orders';

export default class OrderDataAcess {
    async getOrders() {
        const result = await Mongo.db
            .collection(collectionName)
            .aggregate([
                {
                    Slookup: {
                        from: 'ordersItems',
                        localField: '_id',
                        foreingField: 'orderId',
                        as: 'orderItems',
                    },
                },
            ])
            .toArray();

        return result;
    }

    async addOrder(orderData) {
        const { items, ...orderDataRest } = orderData;

        orderDataRest.createdAt = new Date();
        orderDataRest.pickupStatus = 'Pending';
        orderDataRest.userId = new ObjectId(orderDataRest.userId);

        const newOrder = await Mongo.db
            .collection(collectionName)
            .insertOne(orderDataRest);

        if (!newOrder.insertedId) {
            throw new Error('Order Cannot be Iserted');
        }

        items.map((item) => {
            item.plateId = new ObjectId(item.plateId);
            item.orderId = new ObjectId(newOrder.insertedId);
        });

        const result = await Mongo.db
            .collection('orderItems')
            .insertMany(items);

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
