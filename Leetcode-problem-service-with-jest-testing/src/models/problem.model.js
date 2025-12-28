const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true,"Title can not be empty"]
    },
    description:{
        type: String,
        required: [true,"Description can not be empty"]
    },
    difficulty:{
        type: String,
        enum: ['easy','medium','hard'],
        required: [true,"Difficulty can not be empty"],
        default: 'easy'
    },
    testCases: [
        {
            input:{
                type: String,
                required: true,
            },
            output: {
                type: String,
                required: true,
            }
        }
    ],
    codeStubs:[
        {
            language : {
                type : String,
                enum: ['JAVA','CPP','PYTHON'],
                required: true,
            },
            startingSnippet:{
                type: String,
            },
            userSnippet:{
                type: String,
            },
            endingSnippet:{
                type: String,
            },
        }
    ],
    editorail: {
        type: String,
    }
});

const Problem = mongoose.model('Problem',problemSchema);

module.exports=Problem;

