# TP17 : sérialisation JSON, XML et Protobuf

## Installation et exécution
    npm install
    node index.js

## Exemple de résultat (les temps varient selon la machine)
```
json     | data.json  | 127 octets | encodage 0.43 µs | décodage 0.72 µs
xml      | data.xml   | 224 octets | encodage 16.35 µs | décodage 26.58 µs
protobuf | data.proto | 41 octets | encodage 3.19 µs | décodage 1.39 µs
data.proto décodé : {
  employee: [
    { id: 1, name: 'Ali', salary: 9000 },
    { id: 2, name: 'Kamal', salary: 22000 },
    { id: 3, name: 'Amal', salary: 23000 }
  ]
}
```

## Analyse
- XML : le plus volumineux (balises ouvrantes et fermantes).
- JSON : plus compact, mais les noms des champs sont répétés.
- Protobuf : le plus petit (binaire, numéros de champs au lieu des noms).
