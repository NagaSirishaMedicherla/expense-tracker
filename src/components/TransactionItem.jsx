function TransactionItem({ transaction, deleteTransaction }) {
  return (
    <li>
      {transaction.text} ₹{transaction.amount}
      <button onClick={() => deleteTransaction(transaction.id)}>X</button>
    </li>
  );
}

export default TransactionItem;
