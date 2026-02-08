import Loan from "../models/Loan.js";

export const getLoans = async (req, res) => {
  try {
    const loans = await Loan.find().populate("customerId");
    res.json(loans);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const createLoan = async (req, res) => {
  try {
    const loan = await Loan.create(req.body);
    res.status(201).json(loan);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
