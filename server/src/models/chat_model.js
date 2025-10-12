import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    text: {
        user: {
            type: String,
            
        },
        bot: {
            type: String,
            
        }

    },
    seen: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true })

const chatSchema = new mongoose.Schema({

    participants: [{
        type: mongoose.Schema.Types.ObjectId, ref: "User"
    }],
    message: [messageSchema]

})

const chatModel = mongoose.model("chat", chatSchema);

export default chatModel