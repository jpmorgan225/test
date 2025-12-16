import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  montant: {
    type: Number,
    required: [true, 'Le montant est requis'],
    min: [0, 'Le montant doit être positif']
  },
  statut: {
    type: String,
    required: [true, 'Le statut est requis'],
    enum: {
      values: ['en_attente', 'validee', 'annulee'],
      message: 'Statut invalide. Valeurs acceptées: en_attente, validee, annulee'
    },
    default: 'en_attente'
  },
  date: {
    type: Date,
    default: Date.now
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  }
}, {
  timestamps: true
});

export default mongoose.model('Transaction', transactionSchema);