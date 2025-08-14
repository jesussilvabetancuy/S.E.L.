function resolverSistema() {
  let matriz = [
    [parseFloat(document.getElementById('a11').value), parseFloat(document.getElementById('a12').value), parseFloat(document.getElementById('a13').value), parseFloat(document.getElementById('b1').value)],
    [parseFloat(document.getElementById('a21').value), parseFloat(document.getElementById('a22').value), parseFloat(document.getElementById('a23').value), parseFloat(document.getElementById('b2').value)],
    [parseFloat(document.getElementById('a31').value), parseFloat(document.getElementById('a32').value), parseFloat(document.getElementById('a33').value), parseFloat(document.getElementById('b3').value)]
  ];

  let n = 3;

  // Gauss-Jordan
  for (let i = 0; i < n; i++) {
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(matriz[k][i]) > Math.abs(matriz[maxRow][i])) {
        maxRow = k;
      }
    }
    [matriz[i], matriz[maxRow]] = [matriz[maxRow], matriz[i]];

    if (matriz[i][i] === 0) continue;

    let pivote = matriz[i][i];
    for (let j = 0; j <= n; j++) {
      matriz[i][j] /= pivote;
    }

    for (let k = 0; k < n; k++) {
      if (k !== i) {
        let factor = matriz[k][i];
        for (let j = 0; j <= n; j++) {
          matriz[k][j] -= factor * matriz[i][j];
        }
      }
    }
  }

  let unica = true, infinita = false;
  let resultado = [];
  for (let i = 0; i < n; i++) {
    let ceros = 0;
    for (let j = 0; j < n; j++) {
      if (Math.abs(matriz[i][j]) < 1e-8) ceros++;
    }
    if (ceros === n && Math.abs(matriz[i][n]) > 1e-8) {
      unica = false;
      resultado = ["No tiene solución"];
      break;
    }
    if (ceros === n && Math.abs(matriz[i][n]) < 1e-8) {
      infinita = true;
    } else {
      // Redondea a entero
      resultado.push(Math.round(matriz[i][n]));
    }
  }

  if (!unica) {
    document.getElementById('resultado').innerText = "El sistema no tiene solución.";
  } else if (infinita) {
    document.getElementById('resultado').innerText = "El sistema tiene infinitas soluciones.";
  } else {
    document.getElementById('resultado').innerText = "Solución única: x = " + resultado[0] + ", y = " + resultado[1] + ", z = " + resultado[2];
  }
}
