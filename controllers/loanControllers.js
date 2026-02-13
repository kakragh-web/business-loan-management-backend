import Loan from "../models/Loan.js";

export const getLoans = async (req, res) => {
  try {
    const loans = await Loan.find().sort({ createdAt: -1 }); // Sort by newest first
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

export const updateLoan = async (req, res) => {
  try {
    const { id } = req.params;
    const loan = await Loan.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    
    if (!loan) {
      return res.status(404).json({ message: "Loan not found" });
    }
    
    res.json(loan);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteLoan = async (req, res) => {
  try {
    const { id } = req.params;
    const loan = await Loan.findByIdAndDelete(id);
    
    if (!loan) {
      return res.status(404).json({ message: "Loan not found" });
    }
    
    res.json({ message: "Loan deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
