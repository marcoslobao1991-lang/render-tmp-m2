// REGISTRO DE CENAS da VSL Friends BR (Manuela Iriany, embaixadora). c(nome, frase que abre a cena, componente). A cena vai da sua frase até a frase da próxima.
// Frase = texto EXATO do roteiro em português (words.ts). Lead NOVA (c1, 30/11) + corpo da LATAM traduzido (c2 a aula · c3 prova e oferta · c3b trechos novos · c4 garantias e fechamento).
import React from "react";
import { t } from "./kit";
import * as A from "./c1";
import * as B from "./c2";
import * as D from "./c3";
import * as E from "./c4";
import * as T from "./c3b";
import * as L from "./lead";
export type Cena = { nome: string; de: number; Comp: React.FC<{ de: number }> };
let ant = 0;
const c = (nome: string, frase: string | number, Comp: React.FC<{ de: number }>): Cena => { const de = typeof frase === "number" ? frase : t(frase, ant); ant = de; return { nome, de, Comp }; };
export const CENAS: Cena[] = [
  // 07/12 Marcos: lead NOVA = a mesma da VSL BR/LATAM validada (cenas do lead.tsx, as mesmas da VSL do Marcos).
  c("hook", 0, L.Vazio),
  c("traducao", "E funciona porque", L.Traducao),
  c("repeticao", "E a própria repetição das cenas", L.Repeticao),
  c("embolado", "Até o ponto daquele embolado", L.Embolado),
  c("primeiroEp", "E você começar a entender o seu primeiro episódio", L.PrimeiroEp),
  c("aulaEUA", "E não é pra menos que aqui na Fluency Route", L.AulaEUA),
  c("segundo", "Porque depois que você entende o seu primeiro", L.Segundo),
  c("dePrimeira", "Até que a própria repetição das palavras", L.DePrimeira),
  c("operacional", "E você já consegue assistir filmes", L.Operacional),
  c("metas", "Então, se você quer aprender inglês", A.Metas),
  c("unica", "o que eu vou te mostrar aqui", A.Unica),
  c("manuela", "Prazer, meu nome é", A.Manuela),
  c("noventa", "a primeira escola do Brasil", A.Noventa),
  c("mundo", "Hoje a Fluency Route tem alunos", A.Mundo),
  c("dica", "E se você já tentou aprender inglês antes", B.Dica),
  c("series", "Só que a maioria das pessoas que são fluentes", B.Series),
  c("cotidiano", "A primeira coisa pra entender isso", B.Cotidiano),
  c("vocab", "Então, diferente de assistir uma ficção científica", B.Vocab),
  c("quinhentas", "Inclusive, tem um linguista muito famoso", B.Quinhentas),
  c("calculadora", "E eu peguei o script", B.Calculadora),
  c("mesmas", "E tem palavras como", B.Mesmas),
  c("semSentido", "Quando você entende isso, você começa a perceber", B.SemSentido),
  c("essencialTit", "E pra isso, agora eu quero te mostrar a fluência essencial", B.EssencialTit),
  c("peso", "E a primeira coisa da fluência essencial", B.Peso),
  c("jaConhece", "E o interessante é que, se você já estudou", B.JaConhece),
  c("palavraDia", "E agora eu vou te mostrar como", B.PalavraDia),
  c("temTudo", "E é aqui que a gente começa a usar Friends", B.TemTudo),
  c("tresTemp", "E tem gente que já tem essa ideia", B.TresTemp),
  c("funil", "Então vamos lá, pensa uma coisa comigo", B.Funil),
  c("focado", "A gente chama isso de treino concentrado", B.Focado),
  c("nitido", "Quando você faz isso, algumas coisas acontecem", B.Nitido),
  c("segundaCena", "Só que o mais interessante é o que acontece", B.SegundaCena),
  c("metaEp", "E você vai treinando cada cena", B.MetaEp),
  c("resultado", "E a sensação depois de bater", B.Resultado),
  c("musico", "E quem entende muito bem de treino concentrado", B.Musico),
  c("trechos", "E ele não fica treinando a música inteira", B.Trechos),
  c("vantagem", "Só que aqui, como a gente está falando de treino de ouvido", B.Vantagem),
  c("confianca", "Então, como o inglês essencial começa a se repetir", B.Confianca),
  c("cinco", "Na verdade, com cinco episódios", B.Cinco),
  c("risada", "Não é à toa que aqui na Fluency Route", B.Risada),
  c("escada5", "Porque depois que você entende esse primeiro episódio", B.Escada5),
  c("musico2", "E de novo, muito parecido com um músico", B.Musico2),
  c("blocos", "Justamente por causa da fluência essencial", B.Blocos),
  c("centenas", "E é por isso que hoje a Fluency Route conta com centenas", B.Centenas),
  c("aluno", "Olha o que esse aluno mandou", D.Aluno), // 30/11 BR: o depoimento volta (o áudio é em português)
  c("exemplo", "E bom, esse é só um exemplo", D.Exemplo),
  c("honestidad", "E antes de continuar, me responde", T.Honestidad), // microcompromisso
  c("oQue", "E agora que você entendeu como tudo isso funciona", D.OQue),
  c("metaClara", "Primeiro, que aqui você tem uma meta real", D.MetaClara),
  c("conteudo", "E claro que isso é só o começo", D.Conteudo),
  c("appEntrega", "E tudo isso entregue dentro de um aplicativo", D.AppEntrega),
  c("planoVoo", "Esse é o seu plano de voo", D.PlanoVoo),
  c("fala", "Só que a gente não vai parar por aqui. Porque além de treinar o seu ouvido", D.Fala),
  c("shadowing", "E tudo isso dentro de treinos de shadowing", D.Shadowing),
  c("travados", "E agora deixa eu te contar uma coisa. Quando você entende a lógica", D.Travados),
  c("custo", "E pensa no que já te custou", T.Custo), // custo de não agir
  c("poderia", "E a verdade é que a gente podia", D.Poderia),
  c("pilha", "Olha tudo o que você tem", T.Pilha), // pilha antes do preço
  c("baixa", "Só que, desde o primeiro dia aqui na Fluency Route", T.Baixa), // 30/11: sem avatar, a cena do compromisso começa na fala dele
  c("preco", "E hoje você pode garantir o acesso", D.Preco),
  c("naoCurso", "Só que com um detalhe", D.NaoCurso),
  c("clique", "E agora você já pode clicar", D.Clique),
  c("fases", "E agora eu quero te dar mais detalhes", D.Fases),
  c("fase1", "Fase 1:", D.Fase1),
  c("fase2", "Fase 2:", D.Fase2),
  c("fase3", "Fase 3:", D.Fase3),
  c("acesso", "E tudo isso dentro de um acesso completo", D.Acesso),
  c("coragem", "E agora deixa eu te contar uma coisa que pouca gente", E.Coragem),
  c("g7", "Garantia número um", E.G7),
  c("semPergunta", "Sem pergunta, sem formulário", E.SemPergunta),
  c("g90", "Só que a gente não vai parar por aqui, porque a gente pensou", E.G90),
  c("g90cond", "Se você seguir os treinos concentrados", E.G90cond),
  c("risco", "Porque não faz sentido nenhum você continuar", E.Risco),
  c("recap", "Então tá aí", E.Recap),
  c("viraChave", "E deixa eu te falar uma coisa", E.ViraChave),
  c("decisao", "Agora, a decisão é sua", E.Decisao),
  c("pronto", "Está tudo pronto pra você", E.Pronto),
];
// PONTOS DE AVATAR (Marcos: no máx 5 s cada, menos de 1 min no total, escolhidos pelo impacto; lipsync gerado 1 vez).
// [nome, frase que abre, frase que fecha (fim da última palavra)] no texto do roteiro. Áudio separado: ~/manuela-br/voz/lipsync-br.mjs
// PONTOS DE AVATAR (Marcos: no máx 5 s cada, menos de 1 min no total, escolhidos pelo impacto; lipsync gerado 1 vez).
// [nome, frase que abre, frase que fecha (fim da última palavra)] no texto do roteiro. Áudio separado: ~/manuela-br/voz/lipsync-br.mjs
export const AVATAR: [string, string, string][] = [
  ["hook", "Tem um truque simples", "fone de ouvido."],
  ["manuela", "Prazer, meu nome é", "Manuela Iriany"],
  ["concentrado", "A gente chama isso", "de treino concentrado."],
  ["risada", "quando os alunos fazem isso,", "literalmente começam a dar risada"],
  ["compromisso", "Só que, desde o primeiro dia", "nosso compromisso foi outro."],
  ["valor", "E agora deixa eu te contar uma coisa que pouca", "de oferecer por aí."],
  ["decisao", "Agora, a decisão é sua.", "decisão é sua."],
  ["adeus", "É isso aí.", "Até mais!"],
];
