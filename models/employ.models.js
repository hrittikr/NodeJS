import mongoose from "mongoose";

const employSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    department: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    position: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    salary: {
        type: Number,
        required: true,
        min: 0

    },
    dateOfJoining: {
        type: Date,
        required: true
    }
},{ timestamps: true})

const Employ = mongoose.model("Employ", employSchema);

export default Employ;