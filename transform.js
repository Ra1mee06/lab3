const { Transform } = require("stream");
const duplicateEncode = require("./duplicateEncode");

class EncodeTransform extends Transform {
  constructor() {
    super();
    this.data = "";
  }

  _transform(chunk, encoding, callback) {
    this.data += chunk.toString();
    callback();
  }

  _flush(callback) {
    const result = duplicateEncode(this.data.trim());
    this.push(result + "\n");
    callback();
  }
}

module.exports = EncodeTransform;
