function Balance({ transactions }) {
  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((a, b) => a + b, 0);
  const income = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
  const expense = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0);

  return (
    <div>
      <h2>Balance: ₹{total}</h2>
      <p>Income: ₹{income}</p>
      <p>Expense: ₹{Math.abs(expense)}</p>
    </div>
  );
}

export default Balance;
