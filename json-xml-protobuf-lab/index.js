const fs = require('fs');
const convert = require('xml-js');
const protobuf = require('protobufjs');

// Schéma Protobuf
const root = protobuf.loadSync('employee.proto');
const EmployeeList = root.lookupType('Employees');

// Données
const jsonObject = {
  employee: [
    { id: 1, name: 'Ali', salary: 9000 },
    { id: 2, name: 'Kamal', salary: 22000 },
    { id: 3, name: 'Amal', salary: 23000 },
  ],
};

const errMsg = EmployeeList.verify(jsonObject);
if (errMsg) throw Error(errMsg);

// Encodeurs / décodeurs
const options = { compact: true, ignoreComment: true, spaces: 0 };
const formats = {
  json: {
    file: 'data.json',
    encode: () => JSON.stringify(jsonObject),
    decode: (d) => JSON.parse(d),
  },
  xml: {
    file: 'data.xml',
    encode: () => '<root>\n' + convert.json2xml(jsonObject, options) + '\n</root>',
    decode: (d) => convert.xml2js(d, { compact: true }),
  },
  protobuf: {
    file: 'data.proto',
    encode: () => EmployeeList.encode(EmployeeList.create(jsonObject)).finish(),
    decode: (d) => EmployeeList.decode(d),
  },
};

// Temps moyen d'une opération, en microsecondes
function mesurer(fn, n = 10000) {
  const debut = process.hrtime.bigint();
  for (let i = 0; i < n; i++) fn();
  return (Number(process.hrtime.bigint() - debut) / n / 1000).toFixed(2);
}

// Écriture des fichiers, tailles et temps
for (const [nom, f] of Object.entries(formats)) {
  const data = f.encode();
  fs.writeFileSync(f.file, data);
  console.log(
    `${nom.padEnd(8)} | ${f.file.padEnd(10)} | ${fs.statSync(f.file).size} octets` +
    ` | encodage ${mesurer(f.encode)} µs | décodage ${mesurer(() => f.decode(data))} µs`
  );
}

// Vérification : relecture et décodage de data.proto
const decode = EmployeeList.decode(fs.readFileSync('data.proto'));
console.log('data.proto décodé :', EmployeeList.toObject(decode));
