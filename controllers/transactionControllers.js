import Transaction from "../models/Transaction.js";

export const getTransactions = async (req, res) => {
  const transactions = await Transaction.find();
  res.json(transactions);
};

export const createTransaction = async (req, res) => {
  const transaction = await Transaction.create(req.body);
  res.status(201).json(transaction);
};
