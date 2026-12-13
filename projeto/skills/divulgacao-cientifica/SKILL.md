---
name: "divulgacao-cientifica"
description: "Regras para ensinar qualquer área da ciência em vídeos curtos animados (Davi, Ivou) para o público em geral: linguagem simples, equívoco primeiro, Mayer, números em contagem, analogia com limite, fatos datados."
---

# Divulgação científica em vídeo curto

Base: pesquisa de dez/2026 em 11 áreas + pedagogia. Relatório completo: /home/claude/reports/Ciências para divulgação em vídeo.md (notas em /home/claude/research_notes/Ciências para divulgação em vídeo/). Evidência: [A] forte, [B] moderada, [C] extrapolação, [M] mito, [conferir] não checado.

Ideia central: clareza não prova acerto. Quem vê um vídeo com física errada sai tão confiante quanto quem vê o certo (Kulgemeyer & Wittwer) [B]. Por isso a ordem decide: **nomear o erro do público → deixar apostar → prova visual que contradiz → explicação certa → onde a analogia quebra e por que o erro parecia lógico**, tudo num arco só, refutação antes de ~30 s. Vídeos que refutam o equívoco ensinaram mais que os só expositivos (Muller) [B]. O mesmo conteúdo picado em clipes desconexos foi pior lembrado (Wei 2026) [B]: um conceito por vídeo, nunca "5 curiosidades".

## 1. Esqueleto de 90 s (o que cada bloco ensina)
| Tempo | Bloco | Regra |
|---|---|---|
| 0-3 s | Gancho com o erro ("todo mundo acha que...") | Mito pequeno e já marcado com dúvida; nunca sozinho na capa |
| 3-8 s | Aposta ("você acha que é isso?") | Pausa de ~0,5 s |
| 8-25 s | Prova que contradiz (dado, demonstração, contagem) | Imagem na mesma sílaba; um destaque só |
| 25-55 s | Mecanismo em 2-3 passos, com analogia | Rótulo de 2-4 palavras colado ao objeto |
| 55-70 s | Onde a analogia quebra + por que o erro fazia sentido | Re-gancho ("só que essa comparação tem um furo") |
| 70-85 s | Fato com número, fonte e data | Fonte 2-3 s no terço superior/central |
| 85-95 s | Pergunta pros comentários ou gancho da próxima parte | Nunca terminar no mito |
Combina com a skill roteiro-viral (gancho/re-ganchos) e com principios-animacao (movimento).

**Demonstração (pesquisa de 08/12/2026):** antes do resultado, o público aposta (opções 1, 2, 3 + contagem): prever antes ensina mais que só assistir (Crouch e Mazur, 2004). Depois: replay com lupa e uma frase que explica por que o palpite comum erra. Biblioteca em `estudio/src/demos/`.

## 1b. Linguagem simples (público em geral, sem pré-requisito)
Meta: qualquer pessoa entende de primeira, sem pausar e só ouvindo (muita gente ouve sem olhar). Alvo: alguém de 12 anos que nunca viu o assunto. A versão simples também tem que estar certa: simplificar é cortar detalhe, nunca trocar o fato.
- **Palavra do dia a dia primeiro, termo técnico depois (se precisar):** "um túnel no espaço, o que os físicos chamam de buraco de minhoca". Termo técnico só entra se for usado de novo no vídeo; senão, fica de fora. No máximo 1 ou 2 termos novos por vídeo, e cada um aparece escrito na tela, colado na imagem, na hora em que é dito.
- **Frases de 5 a 12 palavras, uma ideia por frase, verbo cedo.** Ordem direta (quem faz o quê). Nada de frase com "que... que... que".
- **Comparação com a vida no Brasil:** feijão, Pix, ônibus lotado, conta de luz, futebol, panela de pressão, freezer, chinelo. A comparação vem ANTES da explicação abstrata.
- **Número simples:** redondo ("quase 4 mil vezes", não "3.850"), em contagem ("1 em cada 6"), comparado a algo conhecido ("do tamanho de 3 campos de futebol", "mais frio que o espaço"). Um número importante por bloco, no máximo.
- **Repetir a ideia-chave 2 vezes com palavras diferentes** (na explicação e no fecho). Repetição não é enrolação para quem ouve uma vez só.
- **Concreto antes do abstrato:** mostrar o exemplo (a bola caindo) e só depois a regra (gravidade puxa tudo igual).
- **Passo a passo visível:** "primeiro... depois... por isso...". Conectores fazem o público acompanhar a lógica (é o mas/portanto do roteiro).
- **Sem pressupor conhecimento:** se o vídeo depende de algo da parte anterior, relembrar em 1 frase (pré-treino), não supor que viram.
- **Ritmo:** com a voz do Mário, ~2,7 palavras/s com pausas; nas partes difíceis, frase mais curta e meio segundo de silêncio depois do dado importante.
- **Testes antes de gerar a narração:**
  1. Teste do sobrinho: ler em voz alta imaginando alguém de 12 anos. Travou numa palavra? Trocar.
  2. Teste da frase única: a ideia do vídeo cabe numa frase sem jargão ("o Davi descobriu que o túnel só abre um instantinho e passa recado, não gente")? Se não cabe, o vídeo está com ideia demais.
  3. Teste do só-áudio: ouvindo sem olhar, dá pra entender? Se depende da imagem, a voz precisa dizer o essencial.
  4. Caçar jargão: palavras como "emaranhado", "inflação", "criptografia", "algoritmo" só ficam se explicadas na mesma frase com palavra comum.
- **Tabela de troca (exemplos):** energia negativa → "energia menor que zero, tipo saldo negativo"; emaranhadas → "ligadas como gêmeas, uma sente o que acontece com a outra" (+ limite: não manda mensagem); inflação → "o mesmo dinheiro comprando menos"; juros compostos → "juros em cima de juros, bola de neve"; algoritmo → "receita passo a passo"; criptografia → "cadeado que só a sua chave abre"; engenharia social → "golpe na conversa, não no computador"; hipótese → "palpite que dá pra testar"; correlação → "acontecem juntos, mas um não causa o outro".
- **Legenda:** palavras curtas e comuns; termo técnico novo em amarelo na primeira vez; nunca uma legenda com mais de 3 palavras difíceis.
- Cuidado: simples não é infantil. Tom de conversa entre iguais, sem "vou explicar bem devagarinho".

## 2. Edição (Mayer, d mediano)
- Objeto entra/mexe **na mesma sílaba** em que é citado (1,31) [A/B].
- Explicação na voz; na tela só palavras-chave perto do objeto (modalidade 1,00; contiguidade espacial 0,82) [A]. Legenda curta é ok (redundância 0,10).
- "Você", tom de conversa (1,00) [A/B]. Voz expressiva.
- Cortar enfeite, piada ou fundo que não encena o conceito (coerência 0,86) [A].
- Um destaque (seta, brilho, cor) por ideia (sinalização 0,70) [A].
- 3-4 blocos com transição clara (segmentação 0,67) [B]; nomear as peças antes do mecanismo (pré-treino 0,78) [B].
- Personagem aponta e reage; boneco parado ao lado não ajuda (corporificação 0,58) [B].
- Mito na tela marcado como errado (X vermelho, carimbo) e menor que o fato [C].
- Meta-análise recente: efeito geral mais modesto (g = 0,37), maior em STEM e para aplicar do que para decorar.

## 2b. Demonstração que desperta curiosidade (pesquisa 13/12/2026)
Guia completo com fontes: `projeto/pesquisas/Demonstrações que despertam curiosidade.md`. Exemplo pronto: `estudio/src/demos/DemoMola.tsx`.
- Dopamina é mais "quero saber" do que prazer: criar a vontade, segurar e **pagar** com surpresa. Nunca prometer na tela que algo "libera dopamina".
- Objeto que todo mundo conhece fazendo algo esquisito, em que a maioria erra **com certeza** (curiosidade é máxima no "quase sei").
- Ordem (~25 s): cena já em andamento com a pergunta → aposta de 3 opções (um personagem erra com o corpo) → segura, o som some → passa **rápido demais** em velocidade real → volta em câmera lenta com **régua parada**, um número e a resposta acendendo → o porquê com **causa de rosto** e duas cores (quem já sabe / quem não sabe) → piada que nasce da física → pergunta nova trocando **uma coisa só**, com quadro parecido com o primeiro.
- No instante do resultado só uma coisa se mexe. Enfeite fora do assunto piora o aprendizado (58 estudos).
- Câmera lenta mostra quantas vezes é mais lenta, com o número certo. A pergunta final tem resposta no comentário fixado ou na próxima parte.

## 2c. Demonstração explicada passo a passo (pedido do dono, 13/12/2026)
Para mostrar **o que acontece por dentro e por quê** (osso, motor, choque). Guia: `projeto/pesquisas/Demonstrações explicadas passo a passo.md`. Exemplo: `estudio/src/demos/DemoSoco.tsx`.
- Ação de verdade → volta ao instante da batida → lupa abre por cima do lugar e a câmera entra → passos numerados (quem, a força, o que ela faz, por que não aguenta) → resultado visto de dentro → sai pela mesma porta → mesma ação mudando uma coisa só → pergunta que a pessoa já sabe responder.
- Um passo = uma frase de até 8 palavras = um movimento, ao mesmo tempo. A frase diz o que está se mexendo, com verbo de criança.
- Só a peça da história acende; mesma cor para a mesma coisa; um objeto de casa repete o movimento do lado (graveto = osso).
- Em episódio, a frase do passo é narrada. Sem sangue: raio X de papel. Nada de conselho médico.

## 3. Números
- **Contagem, nunca só porcentagem**: "10 em cada 1.000" subiu acertos de 16% para 46%; ginecologistas de 21% para 87% (Gigerenzer) [A/B]. Visual: grade de 100 ou 1.000 bonequinhos (gráfico bonito de juros não corrigiu o viés exponencial).
- Risco absoluto junto do relativo ("+18%" de câncer com carne processada = ~7,9% → 9,3% na vida). Mortalidade em vez de sobrevida.
- Pergunta-regra: "X% de quê? De quantos?". Grandezas em tempo (1 milhão de s ≈ 11,6 dias; 1 bilhão ≈ 31,7 anos). Público com base fraca (PISA 2022: 73% abaixo do básico em matemática): intuição visual primeiro, fórmula depois ou nunca.

## 4. Linguagem e analogias
- Toda analogia ganha a linha "onde ela quebra" (também serve de re-gancho).
- Proibido propósito em coisa sem mente: "evoluiu para", "o átomo quer", "a bactéria aprendeu", "o vírus quer", "o corpo sabe". Trocar por "e por isso".
- Desmentido sem mito reverso: Napoleão era mediano, não alto; "não existe certo e errado na língua" também é falso (é adequação ao contexto).
- Mitos de ensino a ignorar [M]: estilos de aprendizagem, pirâmide da aprendizagem, nativos digitais.

## 5. Armadilhas que valem para todas as áreas
Projeção não é fato (safra estimada, "energia escura acabando"). Ganho de laboratório não é usina (fusão: ganho 4,13 sobre o laser, mas ~300 MJ da tomada por tiro). Correlação não é causa. Um estudo não é consenso, sobretudo N < 100 sem replicação. Narrar a data ("em maio de 2026"), nunca "acabou de".

## 6. Folha rápida por área (detalhes, fatos e fontes no relatório)
- **Física/Terra:** erros do FCI (mais pesado cai mais rápido, ação-reação "desigual", força mantém movimento); estações = inclinação ("por que os hemisférios têm estações opostas?"); quântica sem misticismo. Fontes: NASA, Copernicus, WMO, INPE, NOAA, PhET, Hewitt.
- **Química:** ligação = atração elétrica; NaCl é retículo, não molécula; nada de "o átomo quer 8 elétrons" (RSC).
- **Biologia:** atacar teleologia e essencialismo separadamente (falar de populações e variação); resistência é da bactéria, não do corpo; DNA = receita, mas "o forno muda o bolo".
- **Saúde:** explica como funciona, nunca como usar. Zero dose, "tome", "pare", protocolo ou produto; risco absoluto; fonte na tela; sem estigma; temas de suicídio/transtorno alimentar sem método nem números, com canal de ajuda (conferir). Consequência real como argumento (sarampo voltou em 2019; Brasil livre de novo em 12/11/2024). Fontes: OMS/OPAS, Ministério da Saúde, Fiocruz, Anvisa, Butantan, Cochrane.
- **Engenharia:** começar no objeto do dia a dia (tomada, celular, ponte); 88,2% da eletricidade renovável, mas só 50% da energia total (EPE 2025); Carnot contra moto-perpétuo; asa não precisa do "tempo de trânsito igual".
- **Agrárias:** Cerrado (calcário + fósforo, World Food Prize 2006), fixação de nitrogênio na soja, 85% dos fertilizantes importados (ponte com geopolítica), plantio direto (1972). Calcário não é adubo; adubo não é agrotóxico. Fontes: CONAB, Embrapa, Insper Agro.
- **Formais:** paradoxos como plot twist (Monty Hall com 100 portas, aniversário 23 pessoas, regressão à média, Simpson, exame positivo na grade de 1.000, P vs NP como Sudoku). p-valor não é chance da hipótese ser verdade.
- **Sociais/economia/psicologia:** dados oficiais datados (IBGE, BCB, Serasa, IPEA). Só psicologia que replicou; power posing, ego depletion, priming, Stanford e marshmallow "puro" entram só como "o experimento famoso que estava errado" (o marshmallow cai quase a zero controlando renda: virada boa pro Ivou). "Sistema viciado" = incentivos e estruturas, não vilão.
- **Temas contestados/conspiração (Ivou):** prebunking. Ensinar a técnica de manipulação (bode expiatório, falso dilema, linguagem emotiva, ataque pessoal) sem dizer o que é verdade; funcionou igual pros dois lados em clipes de 90 s [A/B]. Reconhecer o que há de real na desconfiança, perguntar "quem ganha?" e "que evidência mudaria minha opinião?", nomear a técnica e não a pessoa, duas leituras em geopolítica, separar fato medido de juízo de valor.
- **Humanas:** "arqueologia do mito": imagem do mito → data e autor da invenção → prova → nuance → pergunta. Linguagem "as evidências indicam", nunca "a verdade que esconderam". Experimentos mentais (Quarto Chinês etc.) fecham com voto, sem "resposta certa".
- **Linguística/artes:** "vossa mercê → você → cê"; preconceito linguístico (Bagno) sem cair em "não existe padrão". Direitos (Lei 9.610/98): 70 anos contados de 1º/jan após a morte; ideias e fatos são livres; citação curta com crédito; a obra de Beethoven é livre, a gravação não; Brasil não tem fair use amplo; redesenhar no próprio estilo e creditar.
- **TI:** analogias físicas com o furo dito (pacotes = cartinhas; DNS = agenda; HTTPS = tubo trancado, mas golpe também tem cadeado; hash = liquidificador; LLM = autocompletar gigante, que subestima). Incógnito não é anonimato (Google apagou dados em 2024).
- **Hacking ético:** autorização é o que separa herói de crime (pentest com contrato, bug bounty). Nada de comando, ferramenta com parâmetro ou passo a passo; ataque como metáfora, defesa como passo real (2FA/passkey, ligar no número antigo, MED do Pix). Regra visual: **dinheiro + pressa + canal novo = PARE e confirme pelo canal antigo**. Lei 14.155/2021: invasão 1-4 anos; fraude eletrônica 4-8.

## 7. Séries
- Cada parte abre com uma **pergunta de recuperação** de 3-5 s sobre a anterior (recuperação e espaçamento são as técnicas de maior evidência, Dunlosky [A]; aplicação em TikTok [C]). Retomar um conceito-chave em intervalos crescentes, aplicado a situação nova; a cada ~5 partes, um "teste você mesmo".
- **Davi:** selo visual fixo "CIÊNCIA REAL" × "FICÇÃO"; o personagem erra primeiro (tentativa ingênua) e acerta depois.
- **Ivou:** psicologia que replica (ancoragem, enquadramento, reconhecer manipulação); conspiração respondida com incentivo e dado.

## 8. Checklist antes de gerar a narração
0. Linguagem simples: passou nos 4 testes da seção 1b (sobrinho de 12 anos, frase única, só-áudio, caça ao jargão). 1. Um conceito, arco completo. 2. Erro nomeado em 3-8 s, refutado antes de ~30 s. 3. Pausa de aposta. 4. Prova visual que contradiz. 5. Toda analogia com "onde quebra". 6. Sem linguagem de propósito. 7. Números em contagem, risco absoluto. 8. Fato que muda com data e fonte. 9. Nenhum estudo não replicado como verdade. 10. Desmentido sem mito reverso. 11. Saúde sem dose/protocolo/produto. 12. TI sem passo a passo, com defesa no final. 13. Tema contestado no formato prebunking. 14. Ficção marcada (Davi). 15. Obra de terceiros: domínio público, redesenhada, creditada; música licenciada.

## 9. Checklist antes de exportar
Sincronia sílaba-imagem; rótulos curtos colados; um destaque por ideia; nada que não explique; personagem reagindo; mito marcado e menor; 3-4 blocos; fonte e data 2-3 s fora da faixa de baixo; capa nunca mostra só o mito; parte de série abre com recuperação.

## 10. Lacunas (calibrar)
Sem fonte nesta rodada: Sweller e reversão da expertise, modelo TWA de analogias, Dahlstrom (narrativa), palavras por minuto ideais, recaps em séries de TikTok, vozes neurais × voz humana, dengue/oropouche, ecologia, teoria musical e cinema, termos de música do TikTok. Fatos com data mudam: reconferir Selic, IPCA, safra, CO₂, solar, anuário de golpes antes de narrar.