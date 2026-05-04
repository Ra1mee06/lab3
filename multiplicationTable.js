function multiplicationTable(n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error("n должно быть положительным целым числом");
  }

  const table = [];

  for (let i = 1; i <= n; i++) {
    const row = [];

    for (let j = 1; j <= n; j++) {
      row.push(i * j);
    }

    table.push(row);
  }

  return table;
}

module.exports = multiplicationTable;