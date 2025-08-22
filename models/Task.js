const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        requried: true,
    },
    completed: {
        type:Boolean,
        default: false,
    }
});

module.exports = mongoose.model('Task',taskSchema);