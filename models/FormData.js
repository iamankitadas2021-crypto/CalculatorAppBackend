const mongoose = require('mongoose');
const HistorySchema = new mongoose.Schema({
    expression: {
        type: String,
        required: true, 
    },
    result: {
        type: String,
        required: true, 
    },
    createdAt: {
        type: Date,
        default: Date.now, 
    },
});

const HistoryModel = mongoose.model('Calculator_History', HistorySchema);

module.exports = HistoryModel;