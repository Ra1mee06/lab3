const fs = require("fs");
const { pipeline } = require("stream");
const { program } = require("commander");
const readline = require("readline");

const EncodeTransform = require("./transform");
const duplicateEncode = require("./duplicateEncode");
const multiplicationTable = require("./multiplicationTable");

program
  .requiredOption("-t, --task <task>", "Task (4 или 4-2)")
  .option("-i, --input <path>", "Input file")
  .option("-o, --output <path>", "Output file")
  .option("-p, --param <value>", "Параметр для задачи (например n для таблицы)");

program.parse(process.argv);
const options = program.opts();

if (!["4", "4-2"].includes(options.task)) {
  console.error("Поддерживаются только задачи: 4 и 4-2");
  process.exit(1);
}

if (options.task === "4-2") {
  let n;

  if (options.param) {
    n = parseInt(options.param);
  } 
  else if (options.input) {
    if (!fs.existsSync(options.input)) {
      console.error("Ошибка: входной файл не существует");
      process.exit(1);
    }

    const data = fs.readFileSync(options.input, "utf-8");
    n = parseInt(data.trim());
  } 
  else {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question("Введите n: ", (answer) => {
      try {
        const result = multiplicationTable(parseInt(answer));
        console.log(JSON.stringify(result));
      } catch (err) {
        console.error("Ошибка:", err.message);
      }
      rl.close();
    });

    return;
  }

  try {
    const result = multiplicationTable(n);

    if (options.output) {
      fs.writeFileSync(options.output, JSON.stringify(result));
    } else {
      console.log(JSON.stringify(result));
    }
  } catch (err) {
    console.error("Ошибка:", err.message);
    process.exit(1);
  }

  return;
}

let inputStream;
let outputStream;

if (options.input) {
  if (!fs.existsSync(options.input)) {
    console.error("Ошибка: входной файл не существует");
    process.exit(1);
  }
  inputStream = fs.createReadStream(options.input);
} else {
  // 👉 интерактивный режим
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Введите строку: "
  });

  rl.prompt();

  rl.on("line", (line) => {
    console.log(duplicateEncode(line.trim()));
    rl.prompt();
  });

  return;
}

if (options.output) {
  outputStream = fs.createWriteStream(options.output);
} else {
  outputStream = process.stdout;
}

pipeline(
  inputStream,
  new EncodeTransform(),
  outputStream,
  (err) => {
    if (err) {
      console.error("Ошибка:", err.message);
      process.exit(1);
    }
  }
);