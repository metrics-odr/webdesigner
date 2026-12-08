# Prints reais editados

Os originais (`../assets/prints/*.png`) são capturas reais da plataforma. Para uso em página pública, `edit.cjs` troca
os dados pessoais por dados fictícios (mesma fonte do produto, Geist) e gera as versões desktop e mobile.

    node edit.cjs specs/01.cjs      # uma imagem; saída em ../assets/prints/editadas/ (PNG, converter para WebP)

Cada `specs/NN.cjs` lista as trocas (`ops`) e os recortes (`crops`/`mobile`). A versão mobile recompõe pixels reais
dos mesmos blocos em coluna única, sem inventar elementos. Dados fictícios: Camila Duarte, Marina Souza, Atelier Demo,
+55 11 98765-4321, canal "Comercial".
