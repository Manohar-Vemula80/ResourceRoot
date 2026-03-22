import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true
        },

        rollNo: {
            type: String,
            required: true,
            unique: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["Student", "Faculty", "Admin"],
            required: true
        },

        // -------- Faculty fields --------
        department: String,
        assignedLab: String,
        experience: String,

        // -------- Admin fields --------
        accessLevel: String,

        // -------- System fields --------
        trustScore: {
  type: Number,
  default: 100
},

penalty: {
  type: Number,
  default: 0
},
        
        // OTP for forgot password
        resetOtp: {
            type: String
        },
        resetOtpExpiry: {
            type: Date
        },


    status: {
            type: String,
            enum: ["Active", "Restricted", "Suspended"],
            default: "Active"
        }
    },
    { timestamps: true }
);

export default mongoose.model("User", userSchema);
