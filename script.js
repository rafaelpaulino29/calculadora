(() => {
  "use strict";

  const visor = document.getElementById("visor");
  const historico = document.getElementById("historico");
  const teclado = document.querySelector(".teclado");

  const estado = {
    atual: "0",
    anterior: null,
    operador: null,
    reiniciar: false,
  };

  const simbolos = { "+": "+", "-": "−", "*": "×", "/": "÷" };

  function formatar(numero) {
    if (!isFinite(numero)) return "Erro";
    // Arredonda para evitar imprecisões de ponto flutuante
    const arredondado = Math.round((numero + Number.EPSILON) * 1e10) / 1e10;
    return arredondado
      .toLocaleString("pt-BR", { maximumFractionDigits: 10 });
  }

  function atualizarVisor() {
    visor.textContent = estado.atual;
    if (estado.operador && estado.anterior !== null) {
      historico.textContent =
        `${formatar(parseFloat(estado.anterior))} ${simbolos[estado.operador]}`;
    } else {
      historico.textContent = "";
    }
  }

  function digitar(num) {
    if (estado.reiniciar) {
      estado.atual = "0";
      estado.reiniciar = false;
    }
    if (estado.atual === "0") {
      estado.atual = num;
    } else {
      estado.atual += num;
    }
  }

  function decimal() {
    if (estado.reiniciar) {
      estado.atual = "0";
      estado.reiniciar = false;
    }
    if (!estado.atual.includes(",")) {
      estado.atual += ",";
    }
  }

  function paraNumero(str) {
    return parseFloat(str.replace(/\./g, "").replace(",", "."));
  }

  function calcular(a, b, op) {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return b === 0 ? NaN : a / b;
      default: return b;
    }
  }

  function definirOperador(op) {
    if (estado.operador && !estado.reiniciar) {
      resolver();
    }
    estado.anterior = String(paraNumero(estado.atual));
    estado.operador = op;
    estado.reiniciar = true;
    marcarOperador(op);
  }

  function resolver() {
    if (estado.operador === null || estado.anterior === null) return;
    const a = parseFloat(estado.anterior);
    const b = paraNumero(estado.atual);
    const resultado = calcular(a, b, estado.operador);
    estado.atual = isFinite(resultado) ? formatar(resultado) : "Erro";
    estado.anterior = null;
    estado.operador = null;
    estado.reiniciar = true;
    marcarOperador(null);
  }

  function limpar() {
    estado.atual = "0";
    estado.anterior = null;
    estado.operador = null;
    estado.reiniciar = false;
    marcarOperador(null);
  }

  function apagar() {
    if (estado.reiniciar) return;
    estado.atual = estado.atual.length > 1
      ? estado.atual.slice(0, -1)
      : "0";
  }

  function porcentagem() {
    const valor = paraNumero(estado.atual);
    if (estado.operador && estado.anterior !== null) {
      const base = parseFloat(estado.anterior);
      estado.atual = formatar((base * valor) / 100);
    } else {
      estado.atual = formatar(valor / 100);
    }
  }

  function marcarOperador(op) {
    document
      .querySelectorAll(".operador")
      .forEach((b) => b.classList.remove("ativo"));
    if (op) {
      const btn = document.querySelector(`[data-operador="${op}"]`);
      if (btn) btn.classList.add("ativo");
    }
  }

  teclado.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    if (btn.dataset.numero !== undefined) {
      digitar(btn.dataset.numero);
    } else if (btn.dataset.operador) {
      definirOperador(btn.dataset.operador);
    } else {
      switch (btn.dataset.acao) {
        case "decimal": decimal(); break;
        case "igual": resolver(); break;
        case "limpar": limpar(); break;
        case "apagar": apagar(); break;
        case "porcentagem": porcentagem(); break;
      }
    }
    atualizarVisor();
  });

  document.addEventListener("keydown", (e) => {
    const k = e.key;
    if (k >= "0" && k <= "9") digitar(k);
    else if (k === "+" || k === "-" || k === "*" || k === "/") definirOperador(k);
    else if (k === "Enter" || k === "=") { e.preventDefault(); resolver(); }
    else if (k === "Escape") limpar();
    else if (k === "Backspace") apagar();
    else if (k === "%") porcentagem();
    else if (k === "." || k === ",") decimal();
    else return;
    atualizarVisor();
  });

  atualizarVisor();
})();
