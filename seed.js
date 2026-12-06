// Dados iniciais (sugestão) — importados do CSV "Insumos hof". Todos marcados como NÃO confirmados.
// pkgPrice = preço pago pela embalagem; pkgQty = quantas "unidades de uso" vêm na embalagem; unit = unidade de uso.
window.SEED = {
  items: [
    ["Luva (caixa 100un)", "Descartáveis", 35, 100, "un", "caixa"],
    ["Gaze não estéril (500un)", "Descartáveis", 30, 500, "un", "pacote"],
    ["Gaze estéril", "Descartáveis", 1, 1, "un", "envelope"],
    ["Clorexidina 2%", "Antissepsia", 30, 1, "frasco", "frasco"],
    ["Vaselina", "Diversos", 35, 1, "pote", "pote"],
    ["Cânula 22G 50mm", "Agulhas/Cânulas", 10, 1, "un", "unidade"],
    ["Anestésico sem vaso 20ml", "Anestésicos", 16, 20, "ml", "frasco"],
    ["Anestésico com vaso (50 tubetes)", "Anestésicos", 185, 50, "tubete", "caixa"],
    ["Gloss labial", "Diversos", 40, 1, "un", "unidade"],
    ["Seringa descartável", "Descartáveis", 0.3, 1, "un", "unidade"],
    ["Seringa botox 50U (100un)", "Descartáveis", 50, 100, "un", "caixa"],
    ["Babador descartável (100un)", "Descartáveis", 20, 100, "un", "pacote"],
    ["Agulha 18G (100un)", "Agulhas/Cânulas", 20, 100, "un", "caixa"],
    ["Torneira de 3 vias", "Descartáveis", 1.5, 1, "un", "unidade"],
    ["Soro fisiológico IV", "Diversos", 1, 1, "un", "unidade"],
    ["Agulha 30G (100un)", "Agulhas/Cânulas", 36, 100, "un", "caixa"],
    ["Água para injeção", "Diversos", 1, 1, "un", "ampola"],
    ["Hidroxiapatita de cálcio", "Bioestimuladores", 500, 1, "seringa", "seringa"],
    ["Sculptra (caixa 2 frascos)", "Bioestimuladores", 2000, 2, "frasco", "caixa"],
    ["Dysport 300U", "Toxina", 900, 300, "U", "frasco"],
    ["Restylane Lyft", "Preenchedores AH", 350, 1, "seringa", "seringa"],
    ["Restylane Kysse", "Preenchedores AH", 480, 1, "seringa", "seringa"],
    ["Restylane Defyne", "Preenchedores AH", 480, 1, "seringa", "seringa"],
    ["Restylane gel", "Preenchedores AH", 250, 1, "seringa", "seringa"],
    ["Hialuronidase", "Diversos", 100, 1, "frasco", "frasco"],
    ["Biogelis Volume (caixa 2 seringas)", "Preenchedores AH", 480, 2, "seringa", "caixa"],
    ["Biogelis Global (caixa 2 seringas)", "Preenchedores AH", 470, 2, "seringa", "caixa"],
    ["Skin Booster", "Skinbooster", 400, 1, "un", "unidade"],
    ["Cartucho microagulhamento (10un)", "Descartáveis", 250, 10, "un", "caixa"],
    ["GHK-Cu", "Ativos", 0, 1, "frasco", "frasco"],
    ["Exossomos", "Ativos", 0, 1, "frasco", "frasco"],
    ["PDRN (10 ampolas)", "Ativos", 539.85, 10, "ampola", "caixa"],
    ["Cápsula de café", "Copa / Conforto", 0, 1, "un", "unidade"]
  ],
  // Kit atendimento do CSV (quantidades por atendimento)
  kit: [
    ["Luva (caixa 100un)", 1], ["Gaze não estéril (500un)", 5], ["Babador descartável (100un)", 2],
    ["Seringa descartável", 2]
  ],
  // procedimentos exemplo (quantidades de uso sugeridas a partir do CSV)
  procedures: [
    ["Toxina botulínica (terço superior)", "HOF", 30, [["Dysport 300U", 150], ["Seringa botox 50U (100un)", 1], ["Agulha 30G (100un)", 1], ["Clorexidina 2%", 0.1], ["Gaze estéril", 1]]],
    ["Preenchimento labial", "HOF", 60, [["Restylane Kysse", 1], ["Anestésico com vaso (50 tubetes)", 3], ["Cânula 22G 50mm", 1], ["Agulha 18G (100un)", 1], ["Gloss labial", 1], ["Clorexidina 2%", 0.1]]],
    ["Bioestimulador Sculptra (1 frasco)", "HOF", 45, [["Sculptra (caixa 2 frascos)", 1], ["Água para injeção", 1], ["Anestésico sem vaso 20ml", 4], ["Cânula 22G 50mm", 1], ["Agulha 18G (100un)", 1], ["Seringa descartável", 2]]]
  ]
};
