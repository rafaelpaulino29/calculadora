# Calculadora

Uma calculadora web simples, responsiva e funcional, feita com HTML, CSS e JavaScript puro (sem dependências).

## Recursos

- Operações básicas: soma, subtração, multiplicação e divisão
- Porcentagem (`%`)
- Apagar último dígito (`⌫`) e limpar tudo (`AC`)
- Suporte a casas decimais (vírgula)
- Histórico da operação em andamento no visor
- Suporte a teclado (números, operadores, Enter, Backspace, Esc)
- Formatação de números no padrão pt-BR
- Tratamento de divisão por zero (exibe "Erro")
- Design responsivo e tema escuro

## Como usar

Abra o arquivo `index.html` em qualquer navegador moderno. Não é necessário instalar nada.

```bash
# Opcional: servir localmente
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Atalhos de teclado

| Tecla              | Ação                  |
| ------------------ | --------------------- |
| `0`–`9`            | Digitar número        |
| `+ - * /`          | Operadores            |
| `Enter` ou `=`     | Calcular resultado    |
| `Backspace`        | Apagar último dígito  |
| `Esc`              | Limpar tudo (AC)      |
| `%`                | Porcentagem           |
| `,` ou `.`         | Separador decimal     |

## Estrutura

```
calculadora/
├── index.html   # Estrutura da página
├── style.css    # Estilos e layout
├── script.js    # Lógica da calculadora
└── README.md
```
