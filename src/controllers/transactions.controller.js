import Transaction from '../models/transaction.model.js';
import { validateTransaction } from '../utils/validate.js';

export const createTransaction = async (req, res, next) => {
  try {
    const { error } = validateTransaction(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Données invalides',
        errors: error
      });
    }

    const transaction = await Transaction.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Transaction créée avec succès',
      data: transaction
    });
  } catch (error) {
    next(error);
  }
};

export const getAllTransactions = async (req, res, next) => {
  try {
    const { statut, dateDebut, dateFin } = req.query;
    const filter = {};

    if (statut) {
      filter.statut = statut;
    }

    if (dateDebut || dateFin) {
      filter.date = {};
      if (dateDebut) filter.date.$gte = new Date(dateDebut);
      if (dateFin) filter.date.$lte = new Date(dateFin);
    }

    const transactions = await Transaction.find(filter)
      .populate('userId', 'nom email')
      .select('-__v')
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    next(error);
  }
};

export const getTransactionById = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id)
      .populate('userId', 'nom email telephone')
      .select('-__v');

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction non trouvée'
      });
    }

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    next(error);
  }
};