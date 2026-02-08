import mongoose from "mongoose";

const loanSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  amount: Number,
  interestRate: Number,
  status: { type: String, default: "Active" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Loan", loanSchema);
