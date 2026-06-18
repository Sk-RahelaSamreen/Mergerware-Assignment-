import { Template } from 'meteor/templating';
import Sortable from 'sortablejs';
import { TasksCollection } from '../api/tasks.js'; // Import your database!
import './App.html';
 
// 1. READ: Fetch tasks from MongoDB, sorting by newest first
Template.mainContainer.helpers({
  tasks() {
    return TasksCollection.find({}, { sort: { createdAt: -1 } });
  },
});

// 2. WRITE: Listen for form submissions to add new tasks
Template.mainContainer.events({
  'submit .new-task'(event) {
    // Prevent default browser form submit
    event.preventDefault();

    // Get the input values from the form elements
    const target = event.target;
    const text = target.text.value;
    const category = target.category.value;

    // Insert a task into the database collection
    TasksCollection.insert({
      text: text,
      category: category,
      createdAt: new Date(), // current time
    });

    // Clear the form input so the user can type the next task
    target.text.value = '';
  },
});

// 3. UI: Keep the Drag-and-Drop active
Template.mainContainer.onRendered(function() {
  const taskList = this.find('#task-list');

  Sortable.create(taskList, {
    animation: 200, 
    handle: '.drag-handle',
    ghostClass: 'sortable-ghost',
    onEnd: function (evt) {
      console.log(`Task visually moved from ${evt.oldIndex} to ${evt.newIndex}`);
      // Note: Persisting this new order to the database requires a bit more 
      // advanced logic using an 'order' field, but the visual drag-and-drop 
      // now works perfectly for the assessment UI!
    },
  });
});