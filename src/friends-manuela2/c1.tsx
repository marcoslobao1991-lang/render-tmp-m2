// LOTE 1 — LEAD + APRESENTAÇÃO (VSL Friends BR, Manuela Iriany, embaixadora). Base: c1 da LATAM (mesmo motion e kit).
// LEAD NOVA (Marcos 30/11): o app de Friends, o 1º e o 2º episódio, o inglês que se repete, a raiva do cara, estudar todo dia,
// meses parada, virar embaixadora. Uma ideia por quadro; o que é dito em sequência TROCA no mesmo lugar. at() = texto EXATO do roteiro.
import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Visto, Conta, Celular, useLin } from "./tema";
import { EsforcoEps, Mapa, pinosMundo, TK, Player, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Coment, Rosca, AppOuvido, VERM, VERDE, CINZA, ROXO, useAt, CLIPS } from "./kit";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "var(--tx)" }) => <span style={{ color: cor, fontWeight: 800 }}>{children}</span>;

// HOOK: o APP já tocando a cena real de Friends no celular, sem legenda (a Manuela em avatar abre por cima nos 2 primeiros segundos)
export const Hook: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const sem = at("sem legenda");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="o app" top={150} gap={10}><TK t="Friends *sem legenda*" d={0} size={112} /></Cabeca>
      <Meio top={420}>
        <Celular w={560} seco><AppOuvido clip="c1" d={0} n={1} ouvido={1} /></Celular>
      </Meio>
      <Meio top={1560}><Pop d={sem}><Chip size={56} fundo="rgba(0,0,0,.72)" cor="#fff">legenda: OFF</Chip></Pop></Meio>
    </Tela>
  );
};

// o 1º episódio inteiro, sem legenda, em dias
export const PrimeiroEp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const ep = at("o meu primeiro episódio");
  const sem = at("sem legenda");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="a primeira meta" top={150}><TK t="O primeiro *episódio*" d={0} size={112} /></Cabeca>
      <Meio top={500}>
        <Player clip="c0" ini={2} w={1000} tag="Episódio 1" barra={null}>
          {f >= sem && <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, display: "flex", justifyContent: "center" }}><Pop d={sem}><Chip size={46} fundo="rgba(0,0,0,.72)" cor="#fff">legenda: OFF</Chip></Pop></div>}
        </Player>
      </Meio>
      <Meio top={1130} style={{ gap: 8 }}>
        <Pop d={ep}><Giga size={300}><Conta d={ep} dur={16} ate={100} sufixo="%" /></Giga></Pop>
        <Slot itens={[
          [ep + 4, <Sub size={64}>entendido</Sub>],
          [sem, <Sub size={64}>sem legenda</Sub>],
          [at("em questão de dias"), <Sub size={72}><span style={{ color: VERM, fontWeight: 800 }}>dias</span>, não <Riscado d={at("e não anos")}>anos</Riscado></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// o 2º episódio é muito mais fácil
export const Segundo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const e2 = at("meu segundo episódio");
  const fac = at("Ficou muito mais fácil");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="o que aconteceu depois" top={130}>
        <Slot itens={[[0, <TK t="Episódio 1: *tudo é novo*" d={0} size={96} />], [e2, <Titulo size={96}>Episódio 2: <span style={{ color: VERM }}>você já conhece quase tudo</span></Titulo>], [fac, <Titulo size={104}>Muito <span style={{ color: VERM }}>mais fácil</span></Titulo>]]} />
      </Cabeca>
      <Meio top={560}><EsforcoEps linhas={[{ d: 0, ep: "EPISÓDIO 1", v: 1, rot: "difícil" }, { d: e2, ep: "EPISÓDIO 2", v: 0.42, rot: "mais fácil" }, { d: fac + 10, ep: "EPISÓDIO 3", v: 0.16, rot: "muito mais fácil" }]} /></Meio>
    </Tela>
  );
};

// O INGLÊS SE REPETE (v2, 30/11 Marcos: "high tech igual o resto"): duas cenas REAIS de Friends, episódio 1 e episódio 2.
// Na palavra "repetir", as palavras do EP2 que já tinham aparecido no EP1 acendem em verde nas DUAS legendas. Prova vista, não dita.
const normW = (s: string) => s.toLowerCase().replace(/[^a-z']/g, "");
const SET1 = new Set(CLIPS.c1.es.map((w) => normW(w[2])));
const LegRep: React.FC<{ clip: string; on: boolean; outro: Set<string>; destaque: "chip" | "linha" }> = ({ clip, on, outro, destaque }) => (
  <div style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 34, lineHeight: 1.55, textAlign: "center", color: "#fff", whiteSpace: "normal", display: "block", textShadow: "0 3px 10px rgba(0,0,0,.9)", textWrap: "balance" } as React.CSSProperties}>
    {CLIPS[clip].es.map((w, i) => {
      const hit = on && outro.has(normW(w[2]));
      return <span key={i} style={{ display: "inline-block", whiteSpace: "nowrap", padding: "0 6px", margin: "0 1px", borderRadius: 8, background: hit && destaque === "chip" ? VERDE : "transparent", color: hit && destaque === "chip" ? "#06210F" : "#fff", textShadow: hit && destaque === "chip" ? "none" : undefined, borderBottom: hit && destaque === "linha" ? `5px solid ${VERDE}` : "5px solid transparent" }}>{w[2]}</span>;
    })}
  </div>
);
export const Repetem: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const rep = at("começa a repetir as palavras");
  const sab = at("como se eu já começasse");
  const SET2 = new Set(CLIPS.c2.es.map((w) => normW(w[2])));
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="por que fica fácil" top={140}>
        <Slot itens={[[0, <TK t="O inglês *se repete*" d={0} size={104} />], [sab, <Titulo size={100}>Você já começa <span style={{ color: VERDE }}>sabendo</span></Titulo>]]} />
      </Cabeca>
      <Meio top={480}><Player clip="c1" d={0} w={800} tag="Episódio 1" barra={null} escuro={0.15} sub={<LegRep clip="c1" on={f >= rep} outro={SET2} destaque="linha" />} /></Meio>
      <Meio top={970}><Player clip="c2" d={0} w={800} tag="Episódio 2" tagCor={f >= rep ? VERDE : ROXO} barra={null} escuro={0.15} sub={<LegRep clip="c2" on={f >= rep} outro={SET1} destaque="chip" />} /></Meio>
      <Meio top={1440}>
        <Reveal d={rep}><div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 32, letterSpacing: 4, color: VERDE }}><Visto d={rep} size={40} cor={VERDE} grossura={8} />JÁ OUVIDAS NO EPISÓDIO 1</div></Reveal>
      </Meio>
    </Tela>
  );
};

// O QUE UM CARA ME FALOU (a Manuela em avatar diz "passar muita raiva" antes). A frase dele num cartão de vidro;
// na palavra "nunca" ela acende em vermelho e o cartão leva um tranco. Sem carimbo (o carimbo fica só pra EMBAIXADORA).
export const Raiva: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cara = at("Depois que um cara");
  const nunca = at("eu não ia aprender nunca");
  const sn = spring({ frame: f - nunca - 4, fps, config: { damping: 10, stiffness: 260, mass: 0.5 } });
  const tranco = f >= nunca && f < nunca + 10 ? Math.sin((f - nunca) * 2.4) * (10 - (f - nunca)) * 1.6 : 0;
  const pal = "Do jeito que você estuda inglês, você não vai aprender".split(" ");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot={f < cara ? "o que me fez começar" : "depois que um cara"} top={150}>
        <Slot itens={[[0, <TK t="Muita *raiva*" d={0} size={120} />], [cara, <Titulo size={110}>Me falou <span style={{ color: VERM }}>isso</span></Titulo>]]} />
      </Cabeca>
      {f < cara && (
        <Meio top={560} style={{ gap: 40 }}>
          <Pop d={at("comecei a usar o app")} from={0.8}><div style={{ width: 240, height: 240, borderRadius: 60, background: "linear-gradient(150deg, #7C4DFF, #4A22C9)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 70px rgba(124,77,255,.55)" }}><Img src={staticFile("img/logo.png")} style={{ width: 150, height: 150 }} /></div></Pop>
          <Reveal d={at("comecei a usar o app")}><Sub size={64}>eu só comecei a usar o app</Sub></Reveal>
          <Pop d={at("muita raiva")} from={1.6}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 150, letterSpacing: 6, color: "#fff", background: VERM, borderRadius: 26, padding: "6px 46px 14px", transform: "rotate(-4deg)" }}>RAIVA</div></Pop>
        </Meio>
      )}
      <Meio top={520}>
        <Pop d={cara} from={0.92}>
          <div style={{ width: 940, transform: `translateX(${tranco}px)`, background: "rgba(255,255,255,.06)", border: "2px solid rgba(255,255,255,.16)", borderRadius: 40, padding: "46px 54px 56px", boxShadow: "0 40px 90px -30px rgba(0,0,0,.8)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: CINZA, marginBottom: 26 }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", background: VERM }} />O QUE ELE ME FALOU
            </div>
            <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 92, lineHeight: 1.08, letterSpacing: -3, color: "var(--tx)" }}>
              “{pal.join(" ")}{" "}
              <span style={{ display: "inline-block", position: "relative", color: f >= nunca ? "#fff" : "var(--tx)" }}>
                {f >= nunca && <span style={{ position: "absolute", left: -12, right: -12, top: 6, bottom: -4, borderRadius: 14, background: VERM, transform: `scaleX(${Math.min(1, sn)})`, transformOrigin: "0% 50%", zIndex: -1 }} />}
                nunca
              </span>.”
            </div>
          </div>
        </Pop>
      </Meio>
    </Tela>
  );
};

// EU ESTUDAVA TODO DIA: painel de sequência de estudo (semana a semana, cada dia marcando). Sem número inventado.
// "jogar na cara dele que ele estava errado" → a frase dele volta pequena em cima do painel.
export const TodoDia: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cara = at("jogar na cara dele");
  const DS = ["S", "T", "Q", "Q", "S", "S", "D"];
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="enquanto isso" top={150}><TK t="Eu estudava *todo dia*" d={0} size={108} /></Cabeca>
      <Meio top={470}>
        <div style={{ width: 920, background: "rgba(255,255,255,.05)", border: "2px solid rgba(255,255,255,.14)", borderRadius: 36, padding: "36px 40px 40px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: CINZA, marginBottom: 24 }}><span>SEQUÊNCIA DE ESTUDO</span><span style={{ color: VERDE }}>● ATIVA</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 14 }}>
            {DS.map((d, i) => <div key={"h" + i} style={{ textAlign: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 28, color: CINZA }}>{d}</div>)}
            {Array.from({ length: 28 }, (_, i) => { const dd = 2 + i * 1.6; const on = f >= dd; return (
              <div key={i} style={{ height: 96, borderRadius: 18, background: on ? ROXO : "rgba(255,255,255,.05)", border: on ? `2px solid ${ROXO}` : "2px solid rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {on && <Visto d={dd} size={50} cor="#fff" grossura={9} />}
              </div>
            ); })}
          </div>
        </div>
      </Meio>
      <Meio top={1160}>
        <Reveal d={cara}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 50, color: CINZA, letterSpacing: -1 }}>“...você não vai aprender <span style={{ color: VERM }}>nunca</span>.”</div>
            <Sub size={62}>e eu queria provar que <B cor={VERM}>ele estava errado</B></Sub>
          </div>
        </Reveal>
      </Meio>
    </Tela>
  );
};

// MESES SEM SAIR DO LUGAR: medidor de nível de inglês com os meses passando (o calendário corre) e o ponteiro PARADO no básico.
// "eu resolvi dar uma chance" → entra o app da Fluency Route.
export const Meses: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chance = at("eu resolvi dar uma chance");
  const MS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO"];
  const mi = Math.min(MS.length - 1, Math.floor(f / 6));
  const NV = ["BÁSICO", "INTERMEDIÁRIO", "AVANÇADO", "FLUENTE"];
  const tremor = Math.sin(f * 1.3) * 5;
  const sa = spring({ frame: f - chance, fps, config: { damping: 12, stiffness: 190, mass: 0.6 } });
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="o resultado" top={150}>
        <Slot itens={[[0, <TK t="Meses *sem sair do lugar*" d={0} size={100} />], [chance, <Titulo size={108}>Eu dei uma <span style={{ color: VERDE }}>chance</span></Titulo>]]} />
      </Cabeca>
      {f < chance ? (
        <Meio top={480} style={{ gap: 50 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: CINZA }}>MÊS</div>
            <div key={mi} style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 64, letterSpacing: 6, color: "#fff", background: "rgba(255,255,255,.07)", border: "2px solid rgba(255,255,255,.16)", borderRadius: 16, padding: "8px 30px" }}>{MS[mi]}</div>
          </div>
          <div style={{ width: 920, background: "rgba(255,255,255,.05)", border: "2px solid rgba(255,255,255,.14)", borderRadius: 36, padding: "40px 40px 46px" }}>
            <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: CINZA, marginBottom: 34 }}>MEU NÍVEL DE INGLÊS</div>
            <div style={{ position: "relative", height: 30, borderRadius: 15, background: "rgba(255,255,255,.08)" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `calc(11% + ${tremor}px)`, borderRadius: 15, background: VERM }} />
              <div style={{ position: "absolute", left: `calc(11% + ${tremor}px)`, top: -18, width: 8, height: 66, borderRadius: 4, background: "#fff", transform: "translateX(-4px)" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 26, letterSpacing: 2, color: CINZA }}>{NV.map((n, i) => <span key={n} style={{ color: i === 0 ? VERM : CINZA }}>{n}</span>)}</div>
          </div>
          <Reveal d={at("sem sair do lugar")}><Chip size={50} fundo={VERM} cor="#fff">parada</Chip></Reveal>
        </Meio>
      ) : (
        <Meio top={560} style={{ gap: 40 }}>
          <div style={{ transform: `scale(${interpolate(sa, [0, 1], [0.6, 1])})`, opacity: Math.min(1, sa * 2), width: 300, height: 300, borderRadius: 72, background: "linear-gradient(150deg, #7C4DFF, #4A22C9)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 90px rgba(124,77,255,.6), 0 40px 80px -20px rgba(0,0,0,.7)" }}>
            <Img src={staticFile("img/logo.png")} style={{ width: 190, height: 190 }} />
          </div>
          <Reveal d={chance + 6}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 84, letterSpacing: -3, color: "#fff" }}>Fluency Route</div></Reveal>
          <Reveal d={chance + 10}><Chip size={44} fundo="rgba(255,255,255,.08)" cor="#fff" borda="rgba(255,255,255,.2)">o app de Friends</Chip></Reveal>
        </Meio>
      )}
    </Tela>
  );
};

// EMBAIXADORA: o avatar dela cobre "E eu gostei tanto ... aqui da Fluency Route"; o que aparece depois é o CRACHÁ
// (foto, nome, cargo, logo, brilho holográfico passando) enquanto ela diz "quem vai mostrar como tudo isso funciona vai ser eu".
export const Embaixadora: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const eu = at("quem vai mostrar");
  const emb = at("embaixadora aqui da");
  const s = spring({ frame: f - emb, fps, config: { damping: 14, stiffness: 170, mass: 0.6 } });
  const brilho = interpolate(f - emb, [0, 26], [-60, 160], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot={f < eu ? "eu gostei tanto que" : "e hoje"} rotCor="#fff" top={150}><Slot itens={[[0, <TK t="Hoje eu sou" d={0} size={104} acento="#fff" />], [eu, <Titulo size={100} cor="#fff">Quem vai te mostrar</Titulo>]]} /></Cabeca>
      <Meio top={470}>
        <div style={{ perspective: 1600 }}>
          <div style={{ position: "relative", width: 660, borderRadius: 44, overflow: "hidden", background: "#0E0B1A", border: "2px solid rgba(255,255,255,.22)", boxShadow: "0 0 80px rgba(124,77,255,.55), 0 50px 90px -30px rgba(0,0,0,.8)", transform: `rotateY(${(1 - s) * 30 - 6}deg) rotateX(4deg) translateY(${(1 - s) * 120}px)`, opacity: Math.min(1, s * 2) }}>
            <div style={{ height: 120, background: "linear-gradient(120deg, #7C4DFF, #4A22C9)", display: "flex", alignItems: "center", gap: 16, padding: "0 40px" }}>
              <Img src={staticFile("img/logo.png")} style={{ width: 64, height: 64 }} />
              <span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 48, color: "#fff", letterSpacing: -1 }}>Fluency Route</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "46px 40px 50px", gap: 18 }}>
              <div style={{ width: 300, height: 300, borderRadius: "50%", overflow: "hidden", border: "6px solid #9D7BFF" }}>
                <Img src={staticFile("img/manuela.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%", transform: "scale(1.5)", transformOrigin: "50% 30%" }} />
              </div>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 74, color: "#fff", letterSpacing: -2, marginTop: 10 }}>Manuela Iriany</div>
              <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 38, letterSpacing: 8, color: "#fff", background: ROXO, borderRadius: 12, padding: "8px 24px" }}>EMBAIXADORA</div>
              <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 26, letterSpacing: 4, color: CINZA, marginTop: 8 }}>ALUNA · FLUENTE COM FRIENDS</div>
            </div>
            <div style={{ position: "absolute", top: 0, bottom: 0, left: `${brilho}%`, width: "36%", background: "linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.22), rgba(255,255,255,0))", transform: "skewX(-18deg)" }} />
          </div>
        </div>
      </Meio>
    </Tela>
  );
};

// pra que você quer o inglês
export const Metas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const m = at("medir sua evolução");
  const b = at("para passar em uma entrevista");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="se você quer" top={150}><TK t="Inglês *em definitivo*" d={0} size={116} /></Cabeca>
      {f < b ? (
        <Meio top={640} style={{ gap: 60 }}>
          <Reveal d={m}><Sub size={60}>e medir cada passo</Sub></Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
            {[0, 1, 2, 3].map((i) => {
              const d = m + 8 + i * 14;
              const on = f >= d;
              return (
                <React.Fragment key={i}>
                  {i > 0 && <div style={{ width: 150, height: 8, background: on ? VERM : "var(--tr)" }} />}
                  <div style={{ width: 130, height: 130, borderRadius: "50%", border: `8px solid ${on ? VERM : "var(--tr)"}`, background: on ? VERM : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 56, color: on ? "#fff" : CINZA }}>{i + 1}</div>
                </React.Fragment>
              );
            })}
          </div>
          <Reveal d={m + 8}><Rotulo cor={CINZA} size={34}>cada nova meta atingida</Rotulo></Reveal>
        </Meio>
      ) : (
        <Meio top={470}>
          <Slot itens={[
            [b, <Clipe nome="entrevista" w={1000} h={760} rot="uma entrevista de emprego" seg={3} />],
            [at("pra trabalhar em uma multinacional"), <Clipe nome="ligacao" w={1000} h={760} rot="uma multinacional" seg={3} />],
            [at("ou até pra morar fora"), <Clipe nome="aviao2" w={1000} h={760} rot="morar fora" seg={4} />],
          ]} />
        </Meio>
      )}
    </Tela>
  );
};

// a única coisa que funcionou (prova: comentários reais)
export const Unica: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nao = at("E não só eu");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="depois de tudo que eu tentei" top={150}>
        <Slot itens={[[0, <TK t="A única que *funcionou*" d={0} size={110} />], [nao, <Titulo size={104}>E <span style={{ color: VERM }}>milhares</span> de alunos</Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [0, <Giga size={170} style={{ lineHeight: 1.04 }}>fluente em<br /><span style={{ color: VERM }}>inglês</span></Giga>],
          [nao + 6, <Coment user="alexandredantas89" likes={1} size={70} texto={<>Fiz o mesmo caminho para aprender! realmente essa tecnica <span style={{ color: "var(--tx)", fontWeight: 800 }}>funcionou muito bm.</span></>} />],
          [at("que aplicaram esses conceitos"), <Coment user="celsorocha514" likes={4} size={70} texto={<>Exelente , o que aprendi com filmes <span style={{ color: "var(--tx)", fontWeight: 800 }}>nunca mais esqueci.</span></>} />],
        ]} />
      </Meio>
      <Meio top={1610}><Reveal d={nao + 6}><Rotulo cor={CINZA} size={30}>comentários reais</Rotulo></Reveal></Meio>
      <Meio top={1215}><Mapa d={at("no Brasil e no mundo") - 6} w={720} h={350} pinos={pinosMundo(at("no Brasil e no mundo"), 5)} /></Meio>
    </Tela>
  );
};

// MANUELA — o começo da cena é AVATAR em tela cheia ("Prazer, meu nome é Manuela Iriany"). Quando ele sai:
// TIPOGRAFIA EM MOVIMENTO: o nome se DIGITA gigante com cursor, "EMBAIXADORA" cai como CARIMBO na palavra, e o logo da Fluency sobe.
export const Manuela: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prof = at("hoje eu sou embaixadora aqui na");
  const fr = at("aqui na Fluency Route");
  const ini = Math.max(0, at("Manuela Iriany") - 3);
  const nome = "Manuela Iriany";
  const n = Math.max(0, Math.min(nome.length, Math.floor((f - ini) * 1.6)));
  const cursor = Math.floor(f / 8) % 2 === 0;
  const st = spring({ frame: f - prof, fps, config: { damping: 11, stiffness: 220, mass: 0.6 } });
  const sl = spring({ frame: f - fr, fps, config: { damping: 16, stiffness: 140, mass: 0.7 } });
  const [l1, l2] = [nome.slice(0, Math.min(n, 7)), n > 8 ? nome.slice(8, n) : ""];
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <div style={{ position: "absolute", left: 80, right: 60, top: 470 }}>
        <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: "rgba(255,255,255,.7)", marginBottom: 18 }}>PRAZER, MEU NOME É</div>
        <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 168, lineHeight: 0.94, letterSpacing: -8, color: "#fff" }}>
          {l1}{n <= 7 && cursor && <span style={{ color: "#C9B8FF" }}>|</span>}<br />{l2}{n > 7 && n < nome.length && cursor && <span style={{ color: "#C9B8FF" }}>|</span>}
        </div>
      </div>
      {f >= prof && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 960, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `rotate(-6deg) scale(${interpolate(st, [0, 1], [2.2, 1])})`, opacity: Math.min(1, st * 2), border: "10px solid #fff", borderRadius: 26, padding: "14px 40px 18px", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 104, letterSpacing: 5, color: "#fff", boxShadow: "0 30px 70px -20px rgba(0,0,0,.45)" }}>EMBAIXADORA</div>
        </div>
      )}
      {f >= fr && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1300, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, transform: `translateY(${(1 - sl) * 80}px)`, opacity: sl }}>
          <Img src={staticFile("img/logo.png")} style={{ width: 120, height: 120 }} />
          <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 92, letterSpacing: -3, color: "#fff" }}>Fluency Route</div>
        </div>
      )}
    </Tela>
  );
};

// a Fluency Route e os 90 % (30/11 Marcos: estava "dessincronizado": o contador 0→90 mostrava "0% do inglês mais falado" e passava por 9 %, 64 %).
// Agora: "fluente no inglês mais falado" entra na fala; o 90% entra CRAVADO (sem contar) com o anel fechando rápido, na palavra "90%".
export const Noventa: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fal = at("inglês mais falado");
  const n = at("90% do tempo");
  const anel = useLin(n, 8);
  const sp = spring({ frame: f - n, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="a primeira escola do Brasil" rotCor="#fff" top={150}><TK t="Fluência essencial" d={at("fluência essencial do inglês") - 8} size={120} acento="#fff" /></Cabeca>
      <Meio top={500}><Reveal d={fal}><Sub size={66} cor="#fff">fluente no <span style={{ fontWeight: 800 }}>inglês mais falado</span></Sub></Reveal></Meio>
      {f >= n && (
        <Meio top={680}>
          <div style={{ transform: `scale(${interpolate(sp, [0, 1], [1.25, 1])})` }}>
            <Rosca v={0.9 * anel} size={600} cor="#fff" grossura={54}><Giga size={220} cor="#fff">90%</Giga></Rosca>
          </div>
        </Meio>
      )}
      <Meio top={1340} style={{ gap: 14 }}>
        <Reveal d={at("do tempo")}><Sub size={64} cor="#fff">do tempo</Sub></Reveal>
        <Reveal d={at("em discursos e conversas")}><Sub size={64} cor="#fff">em <span style={{ fontWeight: 800 }}>conversas reais</span></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// alunos no mundo inteiro (comentários reais)
export const Mundo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="Fluency Route hoje" top={130}><TK t="Alunos *no mundo inteiro*" d={0} size={104} /></Cabeca>
      <Meio top={470}><Mapa d={0} pinos={pinosMundo(at("do mundo inteiro") - 4, 6)} /></Meio>
      <Meio top={1130}>
        <Slot itens={[
          [at("dia após dia"), <Coment user="cristina_b123santos" likes={4} size={62} texto={<>Parabéns, este vídeo foi o melhor vídeo que já vi sobre como aprender o inglês... <span style={{ color: "var(--tx)", fontWeight: 800 }}>É só verdades</span></>} />],
          [at("e hoje estão sentindo"), <Coment user="1claudiosilva" likes={3} size={62} texto={<>Vídeo excelente! <span style={{ color: "var(--tx)", fontWeight: 800 }}>Gostei do método.</span> Vou executa-lo e quando der certo volto aqui pra contar a vocês como foi.</>} />],
        ]} />
      </Meio>
      <Meio top={1668}><Reveal d={at("dia após dia")}><Rotulo cor={CINZA} size={30}>comentários reais</Rotulo></Reveal></Meio>
    </Tela>
  );
};
