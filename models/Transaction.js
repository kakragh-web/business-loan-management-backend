import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  loanId: { type: mongoose.Schema.Types.ObjectId, ref: "Loan" },
  amount: Number,
  type: String,
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Transaction", transactionSchema);
