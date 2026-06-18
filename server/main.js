import { Meteor } from 'meteor/meteor';
import { TasksCollection } from '../imports/api/tasks.js';

Meteor.startup(() => {
  // The server is running and the database collection is successfully initialized.
  console.log("Meteor server started!");
});