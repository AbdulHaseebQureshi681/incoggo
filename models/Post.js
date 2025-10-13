import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    image: {
        type: String,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    likes: {
        type: Array,
        default: []
    },
    comments: {
        type: Array,
        default: []
    },
    video: {
        type: String,
        default: null}
}, {
    timestamps: true
})

const Post = mongoose.models.Post || mongoose.model("Post", PostSchema);
export default Post;
