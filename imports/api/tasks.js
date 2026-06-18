import { Mongo } from 'meteor/mongo';

// This creates a MongoDB collection named 'tasks'
export const TasksCollection = new Mongo.Collection('tasks');