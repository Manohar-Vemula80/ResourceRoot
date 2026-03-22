import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        equipment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Equipment",
            required: true
        }, penalty: {
            type: Number,
            default: 0
        },
        penaltyStatus: {
            type: String,
            enum: ["Paid", "Unpaid"],
            default: "Unpaid"
        },
        damage: {
            type: Boolean,
            default: false
        },
        issue: String // Late Return / Damage,
        ,
        date: {
            type: String, // DD-MM-YYYY
            required: true
        },

        timeSlot: {
            type: String,
            required: true
        },
        expectedReturnDate: {
            type: Date,
            required: true
        },

        purpose: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: ["Pending", "In-Use", "Rejected","Damaged Returned", "Returned"],
            default: "Pending"
        },

        approvedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    },
    { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
