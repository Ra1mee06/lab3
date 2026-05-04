function duplicateEncode(str) {
  const lower = str.toLowerCase();
  const result = [];

  for (let char of lower) {
    if (lower.indexOf(char) === lower.lastIndexOf(char)) {
      result.push("(");
    } else {
      result.push(")");
    }
  }

  return result.join("");
}

module.exports = duplicateEncode;
