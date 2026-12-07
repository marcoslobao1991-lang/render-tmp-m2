// 25/11 TRANSIÇÃO PRA OFERTA (Marcos: "não fizemos uma boa transição pra oferta, nem microcompromisso nem ancoragem").
// Copy nova em ~/latam-friends/voz/novos.json (encaixada pelo pipeline.mjs): microcompromisso (Honestidad), custo de não agir (Custo),
// pilha antes do preço (Pilha) e a âncora despencando depois do avatar "compromiso" (Baixa).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, Tela, Slot, Pop, Reveal, Rotulo, Titulo } from "./tema";
import { ROXO, useAt, TK, Chip, Giga, Riscado, Cabeca, Meio, Painel, Item, VERM, CINZA } from "./kit";

// MICROCOMPROMISSO: 3 perguntas reais sobre a vida dele; cada uma vira uma cena que ele reconhece.
const Anos: React.FC<{ d: number }> = ({ d }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
    {[2021, 2022, 2023, 2024, 2025].map((a, i) => (
      <Pop key={a} d={d + i * 5} from={0.85}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 30, fontFamily: FONTE.tit, fontWeight: 800, whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 84, color: CINZA, letterSpacing: -3 }}>{a}</span>
          <Riscado d={d + i * 5 + 10} h={12}><span style={{ fontSize: 84, color: "var(--tx)", letterSpacing: -3 }}>«esse ano eu aprendo»</span></Riscado>
        </div>
      </Pop>
    ))}
  </div>
);
const SerieEsp: React.FC<{ volta: number }> = ({ volta }) => {
  const f = useCurrentFrame();
  const es = f >= volta;
  return (
    <Painel w={960} pad={40}>
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        <div style={{ width: 230, height: 345, borderRadius: 18, overflow: "hidden", flex: "0 0 230px" }}><Img src={staticFile("img/poster-friends.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 66, color: "var(--tx)", letterSpacing: -2 }}>Friends</div>
          <div style={{ height: 14, borderRadius: 7, background: "rgba(255,255,255,.14)", margin: "26px 0 12px", overflow: "hidden" }}><div style={{ width: "45%", height: "100%", background: VERM }} /></div>
          <div style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 40, color: CINZA }}>10:00 / 22:00</div>
          <div style={{ marginTop: 30, fontFamily: FONTE.sans, fontWeight: 700, fontSize: 40, color: "var(--tx2)" }}>Legenda</div>
          <div style={{ display: "flex", gap: 14, marginTop: 12 }}>
            <Chip size={44} cor={es ? CINZA : "#fff"} fundo={es ? "transparent" : ROXO} borda={es ? CINZA : ROXO}>Inglês</Chip>
            <Chip size={44} cor={es ? "#fff" : CINZA} fundo={es ? VERM : "transparent"} borda={es ? VERM : CINZA}>Português</Chip>
          </div>
        </div>
      </div>
    </Painel>
  );
};
const YesYes: React.FC<{ d: number; yes: number }> = ({ d, yes }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 26, width: 960 }}>
      <Pop d={d} from={0.85} style={{ alignSelf: "flex-start" }}>
        <div style={{ maxWidth: 780, background: "#2A2C33", borderRadius: "40px 40px 40px 10px", padding: "34px 42px", fontFamily: FONTE.sans, fontWeight: 600, fontSize: 52, lineHeight: 1.2, color: "#fff", filter: "blur(5px)" }}>So tell me about your last project and how you handled the pressure?</div>
      </Pop>
      <Rotulo cor={CINZA} size={34} style={{ textAlign: "left" }}>entrevista · aeroporto · reunião</Rotulo>
      {f >= yes && <Pop d={yes} from={0.8} style={{ alignSelf: "flex-end" }}>
        <div style={{ background: ROXO, borderRadius: "40px 40px 10px 40px", padding: "30px 46px", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 72, color: "#fff" }}>yes, yes...</div>
      </Pop>}
    </div>
  );
};
export const Honestidad: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const q1 = at("Há quantos anos você fala"), q3 = at("E se amanhã alguém");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="me responde, nem que seja na sua cabeça" top={150}>
        <Slot itens={[
          [0, <TK t="Com *sinceridade*" d={0} size={120} />],
          [at("Se alguma dessas respostas"), <Titulo size={108}>Alguma te <span style={{ color: VERM }}>incomodou</span>?</Titulo>],
          [at("O que vem agora"), <Titulo size={108}>Isso é <span style={{ color: VERM }}>pra você</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={600}>
        <Slot itens={[
          [q1, <Anos d={q1 + 4} />],
          [at("Quantas vezes você colocou"), <SerieEsp volta={at("voltou pro português")} />],
          [q3, <YesYes d={q3 + 4} yes={at("falando yes")} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// ANCORAGEM NO CUSTO DE NÃO AGIR: a "factura" do que ele já perdeu por não falar inglês.
const LINHAS: [string, string, string][] = [["A vaga que pedia inglês", "e você nem tentou", "A vaga que pedia"], ["O aumento", "foi pra outra pessoa", "O aumento que foi"], ["A viagem", "você dependeu de alguém", "A viagem em que"]];
export const Custo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const tot = at("Isso vale muito mais");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="a conta" top={150}>
        <TK t="O que já te *custou*" d={0} size={116} />
      </Cabeca>
      <Meio top={560}>
        <Painel w={980} pad={56}>
          <Rotulo cor={CINZA} size={34} style={{ textAlign: "left" }}>não falar inglês</Rotulo>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 20 }}>
            {LINHAS.map(([rot, val, frase]) => (
              <Reveal key={rot} d={at(frase)}>
                <div style={{ padding: "30px 0", borderBottom: "2px dashed rgba(255,255,255,.18)" }}>
                  <div style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 56, color: "var(--tx)" }}>{rot}</div>
                  <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 48, color: VERM, marginTop: 6 }}>{val}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Pop d={tot} from={0.85}>
            <div style={{ marginTop: 36 }}>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 60, color: "var(--tx)" }}>Total</div>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 76, color: VERM, letterSpacing: -2, lineHeight: 1.05 }}>mais do que qualquer curso</div>
            </div>
          </Pop>
        </Painel>
      </Meio>
    </Tela>
  );
};

// PILHA ANTES DO PREÇO (stack do Brunson): cada item entra com check NA palavra; o preço só vem depois.
export const Pilha: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const series = at("as temporadas completas");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="tudo o que você recebe" top={150}>
        <TK t="Olha tudo o que você *tem*" d={0} size={112} />
      </Cabeca>
      <Meio top={480} style={{ gap: 22 }}>
        <Item d={at("o método de treino concentrado")} size={52}>Método de treino concentrado</Item>
        <Item d={series} size={52}>Temporadas completas de 3 séries</Item>
        <Pop d={series + 6} from={0.85}>
          <div style={{ display: "flex", gap: 20 }}>
            {["friends", "tahm", "himym"].map((p, i) => <div key={p} style={{ width: 190, height: 285, borderRadius: 18, overflow: "hidden", boxShadow: "0 24px 50px -22px rgba(0,0,0,.6)", transform: `rotate(${(i - 1) * 2}deg)` }}><Img src={staticFile(`img/poster-${p}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>)}
          </div>
        </Pop>
        <Item d={at("a área de pronúncia")} size={52}>Pronúncia com inteligência artificial</Item>
        <Item d={at("os scripts em inglês")} size={52}>Scripts em inglês e português</Item>
        <Item d={at("os áudios de treino")} size={52}>Áudios de treino</Item>
        <Item d={at("as três fases")} size={52}>3 fases: do ouvido à imersão</Item>
      </Meio>
    </Tela>
  );
};

// depois do avatar "nuestro compromiso fue otro": a âncora despenca (3 mil → 1.500); o preço vem na cena seguinte.
export const Baixa: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nao15 = at("você não vai pagar 1.500 reais");
  // 30/11: sem avatar, a cena abre em "desde o primeiro dia... o nosso compromisso foi outro"; o preço riscado só entra quando ela fala o preço
  const pagar = at("Então hoje você não vai pagar");
  const mil = at("3 mil reais");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="desde o primeiro dia, outro compromisso" top={150}>
        <Slot itens={[
          [0, <Titulo size={104}>O nosso compromisso foi <span style={{ color: VERM }}>outro</span></Titulo>],
          [pagar, <Titulo size={104}>Hoje você <span style={{ color: VERM }}>não</span> vai pagar</Titulo>],
          [at("A gente decidiu fazer totalmente diferente"), <Titulo size={104}>A gente fez <span style={{ color: VERM }}>totalmente diferente</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={640} style={{ gap: 50 }}>
        <Pop d={mil} from={0.85}><Giga size={170} cor={CINZA} style={{ whiteSpace: "nowrap" }}><Riscado d={mil + 8} h={22}>R$ 3.000</Riscado></Giga></Pop>
        <Pop d={nao15} from={0.8}><Giga size={150} cor={CINZA} style={{ whiteSpace: "nowrap" }}><Riscado d={nao15 + 8} h={20}>R$ 1.500</Riscado></Giga></Pop>
      </Meio>
    </Tela>
  );
};
