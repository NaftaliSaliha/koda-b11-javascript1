# Menghitung Luas dan Keliling Lingkaran

```mermaid

flowchart TD

start@{ shape: "sm-circ", label: "Start" }
r@{ shape: "lean-r", label: "r"}
process@{ shape: rect, label: "mod = r % 7"}
decision@{ shape: diamond, label: "mod == 0" }
phi1@{ shape: rect, label: "phi = 22/7"}
phi2@{ shape: rect, label: "phi = 3,14"}
luas@{ shape: rect, label: "luas = phi * r * r"}
keliling@{ shape: rect, label: "keliling = 2 * phi * r"}
oluas@{ shape: "lean-r", label: "luas"}
okeliling@{ shape: "lean-r", label: "keliling"}
stop@{ shape: framed-circle, label: "Stop" }

start --> r --> process --> decision
decision --> |ya| phi1 --> luas
decision --> |tidak| phi2 --> luas --> keliling --> oluas --> okeliling --> stop

```