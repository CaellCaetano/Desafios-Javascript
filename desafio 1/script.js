
function fmt(n) {
  return n.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function calcular() {
 
  const a = parseFloat(document.getElementById('val1').value);
  const b = parseFloat(document.getElementById('val2').value);

  
  if (isNaN(a) || isNaN(b)) {
    alert('Por favor, preencha os dois campos!');
    return;
  }

  
  document.getElementById('res-soma').textContent  = fmt(a + b);
  document.getElementById('res-soma').classList.remove('erro');
  document.getElementById('desc-soma').textContent = fmt(a) + ' + ' + fmt(b);

  
  document.getElementById('res-sub').textContent   = fmt(a - b);
  document.getElementById('res-sub').classList.remove('erro');
  document.getElementById('desc-sub').textContent  = fmt(a) + ' − ' + fmt(b);

  
  document.getElementById('res-mult').textContent  = fmt(a * b);
  document.getElementById('res-mult').classList.remove('erro');
  document.getElementById('desc-mult').textContent = fmt(a) + ' × ' + fmt(b);

  
  if (b === 0) {
    document.getElementById('res-div').textContent = 'Erro: div/0';
    document.getElementById('res-div').classList.add('erro');
    document.getElementById('desc-div').textContent = 'B não pode ser zero';
  } else {
    document.getElementById('res-div').textContent  = fmt(a / b);
    document.getElementById('res-div').classList.remove('erro');
    document.getElementById('desc-div').textContent = fmt(a) + ' ÷ ' + fmt(b);
  }
}


document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') calcular();
});