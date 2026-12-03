# Flowchart Area and Circumference Calculation

```mermaid

flowchart TD

start@{ shape: "sm-circ", label: "Start" }
r@{ shape: "lean-r", label: "r"}
process@{ shape: rect, label: "mod = r % 7"}
decision@{ shape: diamond, label: "mod == 0" }
phi1@{ shape: rect, label: "phi = 22/7"}
phi2@{ shape: rect, label: "phi = 3,14"}
area@{ shape: rect, label: "area = phi * r * r"}
circumference@{ shape: rect, label: "circumference = 2 * phi * r"}
outputArea@{ shape: "lean-r", label: "area"}
outputCircumference@{ shape: "lean-r", label: "circumference"}
stop@{ shape: framed-circle, label: "Stop" }

start --> r --> process --> decision
decision --> |ya| phi1 --> area
decision --> |tidak| phi2 --> area --> circumference --> outputArea --> outputCircumference --> stop

```

# Penjelasan Cara Kerja Method
1. Dalam objek circle terdapat key r, phi, area, circumference yang value nya akan digunakan didalam method selectPhi, areaCircumference, dan output
2. Method selectPhi digunakan untuk menentukan phi berdasarkan value dari key r dalam objek circle dan hasilnya di return ke key phi
3. Method areaCircumference memanggil selectPhi untuk mendapat phi kemudian menghitung luas dan keliling lingkaran menggunakan value dari key phi dan r, hasilnya di return ke key area dan circumference
4. Method output memanggil areaCircumference untuk mendapat luas dan keliling kemudian ditampilkan hasilnya dari value key area dan circumference

# Penjelasan Cara Kerja Callback
1. Fungsi output digunakan untuk menampilkan hasil luas dan keliling lingkaran, untuk memanggil fungsi ini dibutuhkan 3 parameter yaitu parameter jari-jari, selectphi, dan areaCircumference
2. Fungsi output memanggil areaCircumference yang membutuhkan 2 parameter yaitu jari-jari dan selectPhi
3. Fungsi areaCircumference memanggil fungsi selectPhi dari parameter