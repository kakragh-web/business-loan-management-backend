import mongoose from "mongoose";

const loanSchema = new mongoose.Schema({
  customer: { type: String, required: true }, // Customer name as string
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" }, // Optional reference
  amount: { type: Number, required: true },
  interestRate: { type: Number, required: true },
  term: { type: Number, required: true }, // Loan term in months
  status: { type: String, default: "Active", enum: ["Active", "Completed", "Pending"] },
  date: { type: String }, // Loan date as string (YYYY-MM-DD)
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Loan", loanSchema);
