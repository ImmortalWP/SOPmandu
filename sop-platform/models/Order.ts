import mongoose, { Schema, type Document, Types } from "mongoose";

export interface IOrder extends Document {
  user: Types.ObjectId;
  title: string;
  targetUniversity?: string;
  program?: string;
  country?: string;
  deadline?: Date;
  notes?: string;
  serviceType: "Writing" | "Editing" | "Review";
  status: "Pending" | "In Progress" | "Completed" | "Under Review";
  price: number;
  assignedWriter?: Types.ObjectId;
  files: string[];
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    targetUniversity: {
      type: String,
      trim: true,
    },
    program: {
      type: String,
      trim: true,
    },
    country: {
      type: String,
      trim: true,
    },
    deadline: {
      type: Date,
    },
    notes: {
      type: String,
    },
    serviceType: {
      type: String,
      enum: ["Writing", "Editing", "Review"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed", "Under Review"],
      default: "Pending",
    },
    price: {
      type: Number,
      required: true,
      default: 0,
    },
    assignedWriter: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    files: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

const Order = mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
