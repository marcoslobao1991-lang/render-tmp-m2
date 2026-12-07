// LOTE 2 — LA CLASE (VSL Friends LATAM): por qué Friends, inglés esencial, el embudo hasta 1 escena, entrenamiento concentrado, el músico, las metas.
// Base: netflix-trick/c2.tsx (mismo motion) con escenas reales de Friends, palabras de ejemplo en INGLÉS y textos en español. at() = texto exacto del guion.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Chave, Visto, Conta, Traco, useLin } from "./tema";
import { EsforcoEps, Mapa, pinosMundo, useTx, ROXO, useAt, TK, Player, SubES, SubCola, useClipT, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Coment, Painel, VERM, CINZA, CLIPS } from "./kit";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "#fff" }) => { const { tx } = useTx(); return <span style={{ color: tx(cor), fontWeight: 800 }}>{children}</span>; };

// "ya oíste hablar de Friends"
export const Dica: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="se você já tentou aprender inglês" top={150}><TK t="Você já ouviu *esse conselho*" d={0} size={108} /></Cabeca>
      <Meio top={520}>
        <Pop d={at("já ouviu falar da série Friends") - 4} from={0.9}>
          <div style={{ width: 920, background: "#6D3FF2", borderRadius: "70px 70px 70px 16px", padding: "64px 60px", fontFamily: FONTE.tit, fontWeight: 700, fontSize: 118, lineHeight: 1.04, letterSpacing: -5, color: "#FFFFFF", boxShadow: "0 40px 80px -30px rgba(109,63,242,.6)" }}>“Aprende inglês com Friends.”</div>
        </Pop>
      </Meio>
      <Meio top={1260}>
        <Slot itens={[
          [at("Tem quem goste"), <Sub size={76}>uns <B>amam</B></Sub>],
          [at("e tem quem não goste"), <Sub size={76} cor={CINZA}>outros dizem que <B cor={VERM}>não funciona</B></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// quien se volvió fluido usó Friends
export const Series: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="quem é fluente de verdade" top={150}>
        <Slot itens={[[0, <TK t="Usou *Friends*" d={0} size={130} />], [at("O interessante é analisar"), <Titulo size={150}>Por quê?</Titulo>], [at("E qual é, então,"), <Titulo size={104}>O <span style={{ color: VERM }}>melhor jeito</span> de aprender inglês com Friends</Titulo>]]} />
      </Cabeca>
      <Meio top={640}><Player clip="c0" ini={4} w={1000} barra={null} /></Meio>
    </Tela>
  );
};

// conversación del día a día = inglés esencial
export const Cotidiano: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c4", 0);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="o tipo certo de série" top={150}><TK t="Conversas *do cotidiano*" d={0} size={104} /></Cabeca>
      <Meio top={520}><Player clip="c4" w={1000} barra={tc / CLIPS.c4.dur} sub={<SubES clip="c4" tc={tc} size={46} />} /></Meio>
      <Meio top={1200} style={{ gap: 30 }}>
        <Reveal d={at("Exatamente o tipo de assunto")}><Sub size={60}>o que a gente fala numa <B>conversa comum</B></Sub></Reveal>
        <Pop d={at("o que a gente chama de inglês essencial")}><Chip size={84} fundo={ROXO} borda={ROXO} cor="#fff">inglês essencial</Chip></Pop>
      </Meio>
    </Tela>
  );
};

// película de ciencia ficción × serie de conversación: el vocabulario
const Lista: React.FC<{ tit: string; itens: string[]; d: number; morto?: number; vivo?: boolean }> = ({ tit, itens, d, morto = 99999, vivo = false }) => {
  const f = useCurrentFrame();
  if (f < d) return null;
  const m = f >= morto;
  return (
    <Painel w={960} pad={46} style={{ opacity: m ? 0.5 : 1, border: vivo ? `3px solid ${VERM}` : undefined }}>
      <Rotulo cor={vivo ? "#fff" : CINZA} size={32} style={{ textAlign: "left", marginBottom: 22 }}>{tit}</Rotulo>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 34px", fontFamily: FONTE.tit, fontWeight: 700, fontSize: 76, letterSpacing: -2, lineHeight: 1.1, color: vivo ? "var(--tx)" : CINZA }}>
        {itens.map((w, i) => <span key={i}>{m ? <Riscado d={morto + i * 3}>{w}</Riscado> : w}</span>)}
      </div>
    </Painel>
  );
};
export const Vocab: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const conv = at("Friends usa exatamente o tipo de vocabulário");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="o que cada uma te ensina" top={150}><TK t="Nem toda série *serve*" d={0} size={112} /></Cabeca>
      <Meio top={520} style={{ gap: 44 }}>
        <Lista tit="ficção científica · assunto aleatório" itens={["wormhole", "hyperdrive", "quantum flux"]} d={at("diferente de assistir uma ficção científica")} morto={conv} />
        <Lista tit="Friends · conversa" itens={["I don't know", "come on", "what's up?", "I mean", "you know"]} d={conv} vivo />
      </Meio>
    </Tela>
  );
};

// 500 palabras (Paul Nation)
export const Quinhentas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const q = at("500 palavras");
  const n = Math.round(useLin(q, 50) * 500);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="Paul Nation · linguista" top={150} />
      <Meio top={290}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(25, 30px)", gap: 8 }}>
          {Array.from({ length: 500 }, (_, i) => <div key={i} style={{ width: 30, height: 30, borderRadius: 7, background: f >= q && i < n ? VERM : "var(--tr)" }} />)}
        </div>
      </Meio>
      <Meio top={1100} style={{ gap: 0 }}>
        <Giga size={330}>{f >= q ? n : 0}</Giga>
        <Slot itens={[[q, <Sub size={70}>palabras</Sub>], [at("é mais do que suficiente"), <Sub size={64}>suficiente pra conversar<br /><B cor={VERM}>o resto da sua vida</B></Sub>]]} />
      </Meio>
    </Tela>
  );
};

// la calculadora de palabras (una temporada entera de Friends)
const ROTEIRO = ["— So, what's going on with you?", "— Nothing. There's nothing to tell.", "— Come on, you're going out with the guy.", "— It's not even a date.", "— Okay, so what do you want to do?", "— I don't know. What do you want?", "— You know what? I'm fine.", "— Are you sure you're okay?", "— Yeah, I just need some coffee.", "— Me too. Let's go.", "— Wait, who is that?", "— I have no idea.", "— Okay, that's not what I meant."];
export const Calculadora: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const res = at("800 palavras diferentes");
  const liga = at("calculadora de palavras");
  const sobe = interpolate(f, [0, res], [0, -520], { extrapolateRight: "clamp" });
  const rola = f >= liga && f < res;
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="Friends · uma temporada" top={150}><TK t="O script numa *calculadora de palavras*" d={0} size={96} /></Cabeca>
      <Meio top={500}>
        <Painel w={980} pad={0} style={{ height: 500, overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", left: 44, right: 30, top: 34, transform: `translateY(${sobe}px)`, fontFamily: FONTE.mono, fontWeight: 500, fontSize: 40, lineHeight: 1.75, color: "var(--tx2)", whiteSpace: "nowrap" }}>
            {[...ROTEIRO, ...ROTEIRO].map((l, i) => <div key={i}>{l}</div>)}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: "linear-gradient(180deg, transparent, var(--pn))" }} />
        </Painel>
      </Meio>
      <Meio top={1060} style={{ gap: 4 }}>
        <Slot itens={[[liga, <Rotulo cor={CINZA} size={34}>contando palavras diferentes…</Rotulo>], [at("em um único episódio"), <Rotulo cor={CINZA} size={34}>um episódio · uma temporada</Rotulo>], [res, <Rotulo cor="#fff" size={34}>palavras diferentes na temporada inteira</Rotulo>]]} />
        <Giga size={340} cor={f >= res ? "#fff" : CINZA} style={{ filter: rola ? "blur(3px)" : undefined, marginTop: 20 }}>{f >= res ? <Conta d={res} dur={20} ate={800} /> : rola ? String(100 + ((f * 37) % 899)) : "000"}</Giga>
        <Reveal d={res + 12}><Sub size={62}>só <B cor={VERM}>800</B>. Só isso.</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// you, that, me, who, what, I: más de 100 veces en un solo episodio
export const Mesmas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const ds = [at("you that me"), at("that me who"), at("me who what"), at("who what I"), at("what I que"), at("I que são usadas")];
  const ws = ["you", "that", "me", "who", "what", "I"];
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="as mesmas palavras" rotCor="#fff" top={150}><TK t="se repetem o tempo inteiro" d={0} size={112} acento="#fff" /></Cabeca>
      <Meio top={560}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 300px)", gap: 30 }}>
          {ws.map((w, i) => {
            const on = f >= ds[i];
            const s = interpolate(f - ds[i], [0, 6], [1.18, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <div key={w} style={{ height: 280, borderRadius: 36, background: on ? "#fff" : "rgba(0,0,0,.28)", border: "2px solid var(--tr)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 150, letterSpacing: -6, color: on ? "#1A0F3D" : "var(--tr)", transform: on ? `scale(${s})` : undefined }}>{w}</div>;
          })}
        </div>
      </Meio>
      <Meio top={1260}><Pop d={at("mais de 100 vezes")}><Sub size={70} cor="#fff"><B>mais de 100 vezes</B> em um único episódio</Sub></Pop></Meio>
    </Tela>
  );
};

// no tiene sentido aprender cosas nuevas que no vas a usar
export const SemSentido: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const dif = at("Só que aqui eu quero te mostrar");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="quando você entende isso" top={150}>
        <Slot itens={[[0, <TK t="Mais coisa nova *não faz sentido*" d={0} size={100} />], [dif, <Titulo size={110}>Um uso <span style={{ color: VERM }}>inteligente</span> do seu tempo</Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [at("aprendendo um monte de coisa nova"), (
            <Painel w={900} pad={56}>
              <Rotulo cor={CINZA} size={32} style={{ textAlign: "left" }}>palavra do dia</Rotulo>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 116, letterSpacing: -5, color: "var(--tx)", margin: "22px 0 8px" }}><Riscado d={at("que você não vai usar")}>pencil sharpener</Riscado></div>
              <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 54, color: CINZA }}>o apontador</div>
              <Reveal d={at("que você não vai usar") + 4}><div style={{ marginTop: 34 }}><Chip size={50} cor="#fff" fundo={ROXO} borda={ROXO}>você nunca vai usar</Chip></div></Reveal>
            </Painel>
          )],
          [dif, <Clipe nome="fone" w={1000} h={700} seg={6} pos="50% 30%" />],
        ]} />
      </Meio>
    </Tela>
  );
};

// FLUIDEZ ESENCIAL (la idea central)
export const EssencialTit: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={520} style={{ gap: 40 }}>
        <Rotulo cor="#fff" size={36}>a ideia por trás do truque</Rotulo>
        <Giga size={210} cor="#fff" style={{ lineHeight: 0.98 }}>Fluência<br />essencial</Giga>
        <Reveal d={at("que é quando você é fluente no essencial")}><Sub size={66} cor="#fff" style={{ maxWidth: 900 }}>fluente no <B>mais usado</B> do inglês</Sub></Reveal>
      </Meio>
    </Tela>
  );
};
export const Peso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const foco = at("e foca todo o seu tempo");
  const f = useCurrentFrame();
  const v = useLin(foco, 70);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="a primeira coisa" top={150}>
        <Slot itens={[[0, <TK t="Fora o *peso*" d={0} size={120} />], [foco, <Titulo size={108}>Todo o seu tempo no <span style={{ color: VERM }}>essencial</span></Titulo>], [at("Exatamente o tipo de fluência"), <Titulo size={110}>A fluência de <span style={{ color: VERM }}>Friends</span></Titulo>]]} />
      </Cabeca>
      {f < foco ? (
        <Meio top={640} style={{ gap: 30 }}>
          {["uma palavra nova", "uma regra nova", "um tempo verbal novo"].map((w, i) => <Pop key={w} d={at("de ficar aprendendo coisa nova") - 6 + i * 7}><Chip size={70} cor={CINZA}><Riscado d={at("de ficar aprendendo coisa nova") + 10 + i * 6}>{w}</Riscado></Chip></Pop>)}
        </Meio>
      ) : f < at("Exatamente o tipo de fluência") ? (
        <Meio top={700} style={{ gap: 30 }}>
          <Rotulo cor={CINZA} size={34}>o quanto você é bom no essencial</Rotulo>
          <Barra v={0.12 + v * 0.84} w={920} h={56} />
          <Sub size={64}>cada vez <B>mejor</B></Sub>
        </Meio>
      ) : (
        <Meio top={640}><Player clip="c3" w={1000} barra={null} /></Meio>
      )}
    </Tela>
  );
};

// ya conoces esas palabras; solo no eres fluido en ellas
export const JaConhece: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nf = at("Você só não é fluente");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="se você já estudou um pouco" top={150}>
        <Slot itens={[[0, <TK t="Você já *conhece* essas palavras" d={0} size={108} />], [nf, <Titulo size={108}>Você só não é <span style={{ color: VERM }}>fluido</span> nelas</Titulo>], [at("E é por isso que fica muito mais fácil"), <Titulo size={108}>Por isso fica <span style={{ color: VERM }}>muito mais fácil</span></Titulo>]]} />
      </Cabeca>
      <Meio top={600}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22, width: 960 }}>
          {["hello", "thanks", "I want", "I have", "okay", "let's go", "what?", "I don't know"].map((w, i) => <Pop key={w} d={at("provavelmente já conhece") - 10 + i * 3}><Chip size={70}>{w}</Chip></Pop>)}
        </div>
      </Meio>
      <Meio top={1130} style={{ gap: 26 }}>
        <Reveal d={nf}>
          <div style={{ display: "flex", flexDirection: "column", gap: 30, width: 920 }}>
            {[["você conhece", 1, "#fff"], ["é fluente nelas", 0.14, VERM]].map(([r, v, cor]) => (
              <div key={r as string}>
                <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 40, letterSpacing: 3, textTransform: "uppercase", color: CINZA, marginBottom: 12 }}>{r}</div>
                <Barra v={(v as number) * useLin(nf + 4, 16)} w={920} h={44} cor={cor as string} />
              </div>
            ))}
          </div>
        </Reveal>
      </Meio>
    </Tela>
  );
};

// una palabra nueva por día no resuelve
export const PalavraDia: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const np = at("Porque não adianta");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="como você vai fazer" top={150}>
        <Slot itens={[[0, <TK t="É *assim*" d={0} size={130} />], [np, <Titulo size={84} style={{ whiteSpace: "nowrap" }}><Riscado d={np + 6}>Uma palavra nova por dia</Riscado></Titulo>]]} />
      </Cabeca>
      <Meio top={560}><Clipe nome="calendario" d={np} w={1000} h={640} seg={7} /></Meio>
      <Meio top={1270}><Reveal d={at("se você não é fluente nem")}><Sub size={64}>primeiro, fluente no <B cor={VERM}>essencial</B></Sub></Reveal></Meio>
    </Tela>
  );
};

// Friends tiene todo lo que necesitas
export const TemTudo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c3", 0);
  const linha = (n: string, txt: React.ReactNode) => (
    <div style={{ display: "flex", alignItems: "center", gap: 30, width: 940 }}>
      <div style={{ flex: "0 0 120px", height: 120, borderRadius: 30, background: VERM, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 64, color: "var(--tx)" }}>{n}</div>
      <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 76, letterSpacing: -3, lineHeight: 1.04, color: "var(--tx)" }}>{txt}</div>
    </div>
  );
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="aqui entra Friends" top={150}><TK t="Tudo o que você precisa, *num lugar só*" d={0} size={98} /></Cabeca>
      <Meio top={540}><Player clip="c3" w={1000} barra={tc / CLIPS.c3.dur} sub={<SubES clip="c3" tc={tc} size={46} />} /></Meio>
      <Meio top={1220}>
        <Slot itens={[
          [at("Com as principais expressões"), linha("1", "as principais expressões")],
          [at("as principais emendas de palavras"), linha("2", "como as palavras se emendam")],
          [at("e o vocabulário exato"), linha("3", "o vocabulário mais usado")],
          [at("usado do jeito mais comum"), linha("4", "usado do jeito que se usa de verdade")],
        ]} />
      </Meio>
    </Tela>
  );
};

// 3 temporadas sin entender nada → lo contrario
export const TresTemp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const op = at("que é fazendo o exato oposto");
  const t3 = at("Ela vai lá e assiste três temporadas");
  if (f >= op) return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={600} style={{ gap: 30 }}>
        <Rotulo cor="#fff" size={36}>um jeito muito melhor</Rotulo>
        <Pop d={op} from={0.8}><Giga size={150} cor="#fff" style={{ lineHeight: 1 }}>Exatamente<br />o oposto</Giga></Pop>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="o que a maioria faz" top={150}>
        <Slot itens={[[0, <TK t="Séries e filmes" d={0} size={112} />], [t3, <Titulo size={112}><span style={{ color: "var(--tx)" }}>3 temporadas enteras</span></Titulo>], [at("A ideia parece até boa"), <Titulo size={112}>Funciona… <span style={{ color: CINZA }}>um pouco</span></Titulo>], [at("Só que tem um jeito muito melhor"), <Titulo size={112}>Tem um <span style={{ color: VERM }}>jeito melhor</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}>
        <Player clip="c0" ini={8} w={1000} barra={null} escuro={0.25} sub={<div style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 48, color: "var(--tx)", textAlign: "center", filter: "blur(6px)" }}>theresgottobesomethingwrongwithhim</div>} />
      </Meio>
      <Meio top={1160} style={{ gap: 24 }}>
        {[1, 2, 3].map((s) => {
          const d = t3 + (s - 1) * 14;
          return (
            <Reveal key={s} d={d}>
              <div style={{ display: "flex", alignItems: "center", gap: 28, width: 940 }}>
                <div style={{ width: 330, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 44, letterSpacing: 3, color: "var(--tx)" }}>TEMPORADA {s}</div>
                <Barra v={interpolate(f - d, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} w={380} h={30} cor="#fff" />
                <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 40, color: CINZA }}>vista</div>
              </div>
            </Reveal>
          );
        })}
        <Reveal d={at("mesmo sem entender nada")}><div style={{ marginTop: 16 }}><Chip size={60} cor="#fff" fundo="rgba(0,0,0,.4)">entendido: <B cor={VERM}>quase nada</B></Chip></div></Reveal>
      </Meio>
    </Tela>
  );
};

// EL EMBUDO: el idioma entero → esencial → 1 episodio → 1 escena
const NUVEM = "you I the to a it and that what is know no oh just this okay yeah me so don't we have of do in my are it's not I'm like right go on with her out get he all your can was there here want think be well hey for at mean gonna look come guys really she good got one about wait sorry thanks why who time how did all believe tell little love now could would never something nothing everything wormhole hyperdrive photosynthesis jurisprudence thermodynamics otorhinolaryngologist deoxyribonucleic idiosyncrasy".split(" ");
export const Funil: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = [at("Quando a gente pensa no idioma inglês"), at("Então a gente reduz pro inglês essencial"), at("Então a gente reduz isso pra um único episódio"), at("E aí a gente reduz pra uma única cena"), at("E é a partir daqui")];
  let est = -1; e.forEach((d, i) => { if (f >= d) est = i; });
  const W = [980, 700, 470, 470, 1000][Math.max(0, est)], H = [860, 600, 400, 264, 562][Math.max(0, est)];
  const s = est < 0 ? 0 : spring({ frame: f - e[est], fps, config: { damping: 18, stiffness: 130, mass: 0.8 } });
  const Wa = est > 0 ? [980, 700, 470, 470][est - 1] : W, Ha = est > 0 ? [860, 600, 400, 264][est - 1] : H;
  const w = Wa + (W - Wa) * s, h = Ha + (H - Ha) * s;
  const ROT = ["o idioma inglês inteiro", "inglês essencial", "1 episódio", "1 cena", "aqui começa tudo"];
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="pensa comigo" top={150}>
        <Slot itens={[[0, <TK t="Menos pra treinar = *mais foco*" d={0} size={104} />], [e[0], <Titulo size={108}>É <span style={{ color: CINZA }}>muita coisa</span> pra aprender</Titulo>], [e[1], <Titulo size={104}>Fora o <span style={{ color: VERM }}>90%</span> do vocabulário</Titulo>], [e[2], <Titulo size={108}>Um único <span style={{ color: VERM }}>episódio</span></Titulo>], [e[3], <Titulo size={108}>Uma única <span style={{ color: VERM }}>cena</span></Titulo>]]} />
      </Cabeca>
      {est >= 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 500, height: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {est > 0 && est < 4 && <div style={{ position: "absolute", width: 980, height: 860, borderRadius: 30, border: "2px dashed var(--tr)" }} />}
          <div style={{ position: "relative", width: w, height: h, borderRadius: 30, overflow: "hidden", background: "#15171C", border: `${est >= 1 ? 4 : 1.5}px solid ${est >= 1 ? VERM : "var(--tr)"}` }}>
            {est <= 1 && <div style={{ position: "absolute", inset: 24, display: "flex", flexWrap: "wrap", gap: "6px 16px", alignContent: "flex-start", fontFamily: FONTE.sans, fontWeight: 600, fontSize: 34, lineHeight: 1.2, color: est === 1 ? "#fff" : "#9DA2AD" }}>{(est === 1 ? NUVEM.slice(0, 60) : NUVEM).map((p, i) => <span key={i}>{p}</span>)}</div>}
            {est >= 2 && <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${w / 1000})`, transformOrigin: "50% 50%" }}><Player clip={est === 2 ? "c0" : "c1"} ini={est === 2 ? 2 : 0} d={e[Math.min(est, 3)]} w={1000} raio={0} barra={null} tag={est === 2 ? "Episódio 1" : est === 3 ? "Cena 1" : undefined} /></div>}
          </div>
        </div>
      )}
      <Meio top={1440}><Slot itens={e.map((d, i) => [d, <Chip size={62} cor="#fff" fundo={i >= 1 ? VERM : "rgba(255,255,255,.08)"} borda={i >= 1 ? VERM : "var(--tr)"}>{ROT[i]}</Chip>] as [number, React.ReactNode])} /></Meio>
    </Tela>
  );
};

// ENTRENAMIENTO CONCENTRADO: la misma escena, varias veces, hasta dominarla (los 1,9 s de la frase son AVATAR)
export const Focado: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const dom = at("até dominar essa cena");
  const claro = interpolate(f, [at("e repete ela várias vezes"), dom + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const { tc } = useClipT("c1", 0);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="a gente chama" rotCor="#fff" top={150}><TK t="Treino concentrado" d={0} size={112} acento="#fff" /></Cabeca>
      <Meio top={520}><Player clip="c1" w={1000} rep barra={tc / CLIPS.c1.dur} sub={claro > 0.95 ? <SubES clip="c1" tc={tc} size={46} /> : <SubCola clip="c1" claro={claro} size={46} />} /></Meio>
      <Meio top={1200} style={{ gap: 26 }}>
        <Slot itens={[
          [at("em vez de ficar vendo um monte"), <Sub size={64} cor="#fff"><Riscado d={at("de um jeito raso e aleatório") + 4} cor="#fff">um monte de coisa aleatória</Riscado></Sub>],
          [at("você pega uma única cena"), <Sub size={70} cor="#fff"><B>uma cena</B>, repetindo</Sub>],
          [dom, <div style={{ display: "flex", alignItems: "center", gap: 24 }}><Visto d={dom + 4} size={100} cor="#fff" grossura={15} /><Sub size={74} cor="#fff">cena <B>dominada</B></Sub></div>],
        ]} />
      </Meio>
    </Tela>
  );
};

// lo enredado se vuelve nítido; la velocidad era normal
export const Nitido: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c1", 0);
  const vel = at("estão falando numa velocidade normal");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="o que acontece depois" top={150}>
        <Slot itens={[[0, <TK t="Algumas *coisas acontecem*" d={0} size={112} />], [at("Primeiro, aquele embolado do inglês"), <Titulo size={112}>O embolado fica <span style={{ color: VERM }}>nítido</span></Titulo>], [at("Você começa a perceber que, na verdade,"), <Titulo size={112}>Nunca foi <span style={{ color: VERM }}>rápido demais</span></Titulo>]]} />
      </Cabeca>
      <Meio top={540}><Player clip="c1" w={1000} barra={tc / CLIPS.c1.dur} sub={<SubES clip="c1" tc={tc} size={48} />} /></Meio>
      <Meio top={1220}><Pop d={vel}><div style={{ display: "flex", alignItems: "baseline", gap: 26 }}><Giga size={230}>1.0×</Giga><Sub size={64}>velocidade normal</Sub></div></Pop></Meio>
    </Tela>
  );
};

// la segunda escena ya es más fácil
export const SegundaCena: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c2", 0);
  const rep = at("Você começa a perceber como o inglês se repete");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="depois você vai pra próxima" top={150}><TK t="A cena 2 fica *muito mais fácil*" d={0} size={104} /></Cabeca>
      <Meio top={520}><Player clip="c2" w={1000} tag="Cena 2" barra={tc / CLIPS.c2.dur} sub={<SubES clip="c2" tc={tc} size={48} />} /></Meio>
      <Meio top={1190} style={{ gap: 30 }}>
        <Reveal d={rep}><Sub size={64}>o inglês <B cor={VERM}>se repete</B> o tempo inteiro</Sub></Reveal>
        <div style={{ display: "flex", gap: 18 }}>{["you", "the", "that", "what", "with"].map((w, i) => <Pop key={w} d={rep + 6 + i * 4}><Chip size={62} cor="#fff" fundo={ROXO} borda={ROXO}>{w}</Chip></Pop>)}</div>
        <Reveal d={rep + 26}><Rotulo cor={CINZA} size={32}>palavras que você já treinou</Rotulo></Reveal>
      </Meio>
    </Tela>
  );
};

// escena por escena hasta la 1ª meta: el episodio entero, 100 %, sin subtítulos
export const MetaEp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cem = at("100% em inglês, sem legenda");
  const ep = at("20 minutos de conversa");
  const n = Math.round(interpolate(f, [0, cem + 10], [0, 96], { extrapolateRight: "clamp" }));
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="a sua primeira meta de fluência" top={150}>
        <Slot itens={[[0, <TK t="Cena por cena" d={0} size={116} />], [at("entender esse episódio"), <Titulo size={108}>O <span style={{ color: VERM }}>episódio</span> inteiro</Titulo>], [at("E você pode fazer isso em questão de dias"), <Titulo size={108}>Em <span style={{ color: VERM }}>dias</span>. Não em <Riscado d={at("e não de anos", de + 10) + 2}>anos</Riscado>.</Titulo>]]} />
      </Cabeca>
      {f < ep ? (
        <>
          <Meio top={520}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 66px)", gap: 12 }}>
              {Array.from({ length: 96 }, (_, i) => <div key={i} style={{ width: 66, height: 66, borderRadius: 14, background: i < n ? VERM : "var(--tr)" }} />)}
            </div>
          </Meio>
          <Meio top={1200} style={{ gap: 6 }}>
            <Giga size={260}>{Math.round((n / 96) * 100)}%</Giga>
            <Slot itens={[[0, <Sub size={60}>cenas que você entende</Sub>], [cem, <Sub size={60}>100% en inglés</Sub>], [at("sem legenda", de + 5), <Sub size={64}><B cor={VERM}>sem legenda</B></Sub>]]} />
          </Meio>
        </>
      ) : (
        <>
          <Meio top={540}><Player clip="c0" ini={2} d={ep} w={1000} tag="Episódio 1 · sem legenda" barra={Math.min(1, (f - ep) / (at("E você pode fazer isso em questão de dias") - ep + 60))} /></Meio>
          <Meio top={1220}><Slot itens={[[ep, <Sub size={66}>do começo <B>ao fim</B></Sub>], [at("e você entendendo absolutamente"), <Sub size={70}>entendendo <B cor={VERM}>absolutamente tudo</B></Sub>]]} /></Meio>
        </>
      )}
    </Tela>
  );
};

// por primera vez: entrenamiento → resultado
export const Resultado: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const d = at("você está treinando inglês de verdade");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="a sensação" top={150}><TK t="Pela *primeira vez*" d={0} size={124} /></Cabeca>
      <div style={{ position: "absolute", left: 90, top: 560, width: 900, height: 620 }}>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 900, height: 3, background: "var(--tr)" }} />
        <Traco d={d} dur={50} w={14} cor={VERM} path="M0,600 C200,590 320,520 450,380 S760,90 900,20" />
        <Reveal d={d} style={{ position: "absolute", left: 0, bottom: -70 }}><Rotulo cor={CINZA} size={32}>o seu treino</Rotulo></Reveal>
        <Reveal d={at("e tendo resultado")} style={{ position: "absolute", right: 0, top: -90 }}><Chip size={56} cor="#fff" fundo={ROXO} borda={ROXO}>resultados</Chip></Reveal>
      </div>
      <Meio top={1340}><Reveal d={d}><Sub size={68}>você está <B>treinando</B> inglês de verdade</Sub></Reveal></Meio>
    </Tela>
  );
};

// los músicos conocen el entrenamiento concentrado
export const Musico: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="quem entende de treino concentrado" top={150}>
        <Slot itens={[[0, <TK t="Os músicos" d={0} size={140} />], [at("aprende uma única música por vez"), <Titulo size={112}><span style={{ color: VERM }}>Uma música</span> por vez</Titulo>]]} />
      </Cabeca>
      <Meio top={520}><Clipe nome="violao" w={1000} h={900} seg={9} /></Meio>
    </Tela>
  );
};
// la canción en fragmentos: un fragmento en repetición; los siguientes son más fáciles. Después: inglés = habilidad
export const Trechos: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const q = at("Ele divide em trechos");
  const r = at("e fica repetindo cada trecho");
  const facil = at("E aquele trecho vai ficando mais fácil");
  const prox = at("Vão ficando cada vez mais fáceis");
  const esp = at("E bom, no inglês acontece exatamente");
  const seg = [0.18, 0.14, 0.2, 0.16, 0.17, 0.15];
  const voltas = f >= r ? Math.min(6, 1 + Math.floor((f - r) / 14)) : 0;
  return (
    <Tela fundo={f >= esp ? FUNDO_QUENTE : FUNDO_FRIO}>
      <Cabeca rot={f >= esp ? "e no inglês" : "como um músico treina"} rotCor={f >= esp ? "#fff" : CINZA} top={150}>
        <Slot itens={[[0, <TK t="Não a *música inteira*" d={0} size={112} />], [q, <Titulo size={112}>Trecho por <span style={{ color: VERM }}>fragmento</span></Titulo>], [esp, <Titulo size={116}>Exatamente igual</Titulo>], [at("porque o inglês também é"), <Titulo size={108}>O inglês é uma <span style={{ color: "var(--tx)" }}>habilidade</span></Titulo>]]} />
      </Cabeca>
      <Meio top={640} style={{ gap: 40 }}>
        <Rotulo cor={f >= esp ? "#fff" : CINZA} size={34}>{f >= esp ? "um episódio" : "uma música"}</Rotulo>
        <div style={{ display: "flex", gap: f >= q ? 14 : 0, width: 960, height: 200 }}>
          {seg.map((w, i) => {
            const feito = i === 0 ? f >= facil : f >= prox + (i - 1) * 7;
            const ativo = i === 0 && f >= r && f < facil;
            return <div key={i} style={{ flex: w, borderRadius: f >= q ? 22 : 0, background: feito ? (f >= esp ? "#fff" : VERM) : "var(--tr)", border: ativo ? `5px solid ${VERM}` : "1.5px solid var(--tr)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 54, color: "var(--tx)" }}>{ativo ? `${voltas}×` : ""}</div>;
          })}
        </div>
        <Slot itens={[
          [r, <Sub size={66}>repete <B>um trecho</B></Sub>],
          [facil, <Sub size={66}>aquele trecho fica <B cor={VERM}>mais fácil</B></Sub>],
          [at("E adivinha o que acontece"), <Sub size={66}>e os próximos?</Sub>],
          [prox, <Sub size={66}><B cor={VERM}>cada vez mais fáceis</B></Sub>],
          [esp, <Sub size={66} cor="#fff">trechos = <B>cenas</B></Sub>],
          [at("precisa de treino e repetição"), <Sub size={66} cor="#fff">treino + <B>repetição</B></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// la ventaja: el entrenamiento de oído cabe en tu día
export const Vantagem: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const off = at("desligar a tradução mental");
  const on = 1 - useLin(off, 7);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="treino de ouvido" top={150}>
        <Slot itens={[[0, <TK t="Você tem uma *vantagem*" d={0} size={112} />], [at("justamente porque você está treinando o automático"), <Titulo size={108}>O <span style={{ color: VERM }}>automático</span> do seu cérebro</Titulo>], [off - 30, <Titulo size={100}>Tradução mental: <span style={{ color: f >= off + 4 ? VERM : CINZA }}>{f >= off + 4 ? "OFF" : "ON"}</span></Titulo>]]} />
      </Cabeca>
      <Meio top={540}>
        <Slot itens={[
          [0, <Clipe nome="fone" w={1000} h={700} rot="com o fone de ouvido" seg={4} pos="50% 30%" />],
          [at("você pode fazer isso enquanto faz outras coisas"), <Clipe nome="dirigir" w={1000} h={700} rot="enquanto dirige" seg={4} />],
          [at("justamente porque você está treinando o automático"), <Clipe nome="bike" w={1000} h={700} rot="enquanto treina" seg={5} />],
          [at("Quando você está fazendo outras coisas"), <Clipe nome="dirigir" ini={6} w={1000} h={700} rot="enquanto faz qualquer coisa" seg={7} />],
        ]} />
      </Meio>
      <Meio top={1310} style={{ gap: 26 }}>
        {f >= off - 30 && <Chave on={on} w={320} corOn={CINZA} />}
        <Reveal d={at("adquirir o idioma de verdade")}><Sub size={66}>aí sim <B cor={VERM}>adquire</B> o idioma</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// la confianza para ver otras cosas
export const Confianca: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="depois de poucos episódios" top={150}><TK t="Muito mais *confiança*" d={0} size={116} /></Cabeca>
      <Meio top={520}>
        <Slot itens={[
          [0, <Player clip="c5" w={1000} barra={null} />],
          [at("pra assistir outras coisas em inglês"), <Clipe nome="tv" w={1000} h={760} rot="outras séries em inglês" seg={4} />],
          [at("Ou até pra começar a ver"), <Clipe nome="celular2" w={1000} h={760} rot="o que você gosta de ver" seg={4} />],
          [at("ou um livro em inglês"), <Clipe nome="estudo" w={1000} h={760} rot="um livro em inglês" seg={3} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// 5 episodios · todo el mundo estudia, tú entrenas
export const Cinco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const tr = at("Porque enquanto todo mundo");
  if (f >= tr) return (
    <Tela fundo={FUNDO}>
      <Meio top={420} style={{ gap: 70 }}>
        <div style={{ textAlign: "center" }}>
          <Rotulo cor={CINZA} size={36}>todo mundo</Rotulo>
          <Giga size={160} cor={CINZA} style={{ marginTop: 16 }}><Riscado d={at("e ficando travado")} h={16}>estudando</Riscado></Giga>
          <Reveal d={at("e ficando travado")}><Sub size={56} cor={CINZA} style={{ marginTop: 14 }}>e travado</Sub></Reveal>
        </div>
        <Pop d={at("você vai estar, de verdade,")}>
          <div style={{ textAlign: "center" }}>
            <Rotulo cor="#fff" size={36}>você</Rotulo>
            <Giga size={170} cor={VERM} style={{ marginTop: 16 }}>treinando</Giga>
          </div>
        </Pop>
        <Reveal d={at("pra destravar a sua fluência")}><Sub size={60}>fluência <B>destravada</B>. Sem traduzir.</Sub></Reveal>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={360} style={{ gap: 0 }}>
        <Rotulo cor="#fff" size={36}>com só</Rotulo>
        <Giga size={760} cor="#fff" style={{ lineHeight: 0.92 }}>5</Giga>
        <Giga size={170} cor="#fff">episódios</Giga>
        <Reveal d={at("o seu inglês já entra num nível")}><Sub size={64} cor="#fff" style={{ marginTop: 44 }}>um nível que <B>você nunca viu antes</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// los alumnos se ríen (la primera frase es AVATAR)
export const Risada: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="aqui na Fluency Route" top={150}>
        <Slot itens={[[0, <TK t="Os alunos *dão risada*" d={0} size={112} />], [at("E é por isso que, dentro do nosso treinamento"), <Titulo size={112}>A <span style={{ color: VERM }}>primeira meta</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}><Clipe nome="rindo" w={1000} h={720} seg={9} /></Meio>
      <Meio top={1300} style={{ gap: 20 }}>
        <Slot itens={[
          [at("quando percebem"), <Sub size={62}>“peraí… eu tô <B>entendendo</B>”</Sub>],
          [at("o primeiro episódio deles 100%"), <Sub size={62}>primeiro episódio · <B cor={VERM}>100%</B> · sem legenda</Sub>],
          [at("e a primeira meta que a gente coloca"), <Sub size={62}>episódio 1, <B cor={VERM}>sem legenda</B></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// cada episodio se vuelve más fácil
export const Escada5: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="cada episódio novo" top={130}>
        <Slot itens={[[0, <TK t="Episódio 2: *muito mais fácil*" d={0} size={96} />], [at("e o terceiro nem se fala"), <Titulo size={96}>Episódio 3: <span style={{ color: VERM }}>nem se fala</span></Titulo>], [at("você não quer parar de treinar"), <Titulo size={96}>Você não quer <span style={{ color: VERM }}>parar</span></Titulo>], [at("Até porque tudo começa a ficar mais fácil"), <Titulo size={96}>Mais fácil. E <span style={{ color: VERM }}>mais divertido.</span></Titulo>]]} />
      </Cabeca>
      <Meio top={560}><EsforcoEps linhas={[{ d: 0, ep: "EPISÓDIO 1", v: 1, rot: "difícil" }, { d: at("o segundo fica muito mais fácil"), ep: "EPISÓDIO 2", v: 0.42, rot: "muito mais fácil" }, { d: at("e o terceiro nem se fala"), ep: "EPISÓDIO 3", v: 0.14, rot: "nem se fala" }]} /></Meio>
    </Tela>
  );
};

// otra vez el músico: la 1ª canción es la más difícil
export const Musico2: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="muito parecido com um músico" top={150}>
        <Slot itens={[
          [0, <TK t="Música 1: *difícil*" d={at("a primeira música é difícil") - 4} size={120} acento={CINZA} />],
          [at("a segunda fica muito mais gostosa"), <Titulo size={120}>Música 2: <span style={{ color: VERM }}>divertida</span></Titulo>],
          [at("a terceira mais ainda"), <Titulo size={116}>Música 3: <span style={{ color: VERM }}>mais ainda</span></Titulo>],
          [at("em questão de minutos") - 20, <Titulo size={112}>Uma música nova em <span style={{ color: VERM }}>minutos</span></Titulo>],
          [at("No inglês isso também acontece"), <Titulo size={116}>No inglês, <span style={{ color: VERM }}>igual</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={520}><Clipe nome="violao2" w={1000} h={900} seg={12} /></Meio>
    </Tela>
  );
};

// el episodio nuevo ya viene lleno de lo que entrenaste
const BLOCOS = ["what's up?", "come on", "I don't know", "I have to", "let's go", "why?", "I'm sorry", "it's okay", "no way", "right now", "I swear", "really?"];
export const Blocos: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cheio = at("já está cheio de palavras");
  const salto = at("E aí você começa a sentir");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="pela fluência essencial" top={150}>
        <Slot itens={[[0, <TK t="Cada episódio novo" d={0} size={116} />], [cheio, <Titulo size={110}>já te <span style={{ color: VERM }}>suena</span></Titulo>], [salto, <Titulo size={110}>Uma evolução <span style={{ color: VERM }}>brusca</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}>
        <Painel w={980} pad={40}>
          <Rotulo cor="#fff" size={34} style={{ textAlign: "left", marginBottom: 26 }}>Episódio 2 · o que tem dentro</Rotulo>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {BLOCOS.map((b, i) => {
              const novo = i === 5 || i === 10;
              const on = f >= cheio + i * 3 && !novo;
              return <div key={b} style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 56, padding: "16px 28px", borderRadius: 20, background: on ? VERM : "rgba(255,255,255,.07)", color: on ? "#fff" : CINZA, border: "1.5px solid var(--tr)" }}>{b}</div>;
            })}
          </div>
        </Painel>
      </Meio>
      <Meio top={1480} style={{ gap: 18 }}>
        <Slot itens={[
          [at("palavras, expressões e blocos"), <Sub size={60}>palavras, expressões, blocos de conversa</Sub>],
          [at("que você treinou no anterior"), <div style={{ display: "flex", gap: 30, alignItems: "center" }}><Chip size={50} cor="#fff" fundo={ROXO} borda={ROXO}>já treinado</Chip><Chip size={50} cor={CINZA}>novo</Chip></div>],
        ]} />
      </Meio>
    </Tela>
  );
};

// cientos de alumnos
export const Centenas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="Fluency Route hoje" top={130}><TK t="*Centenas* de alunos no mundo inteiro" d={0} size={90} /></Cabeca>
      <Meio top={500}><Mapa d={0} pinos={pinosMundo(at("do mundo inteiro") - 6, 5)} /></Meio>
      <Meio top={1160}>
        <Slot itens={[
          [at("que estão destravando"), <Coment user="edwilsontoledo4499" likes={5} size={54} texto={<>Eu aprendi a tocar violão sozinho e é exatamente como você diz. <span style={{ color: "var(--tx)", fontWeight: 800 }}>Os meus ouvidos foram meus professores.</span></>} />],
          [at("internalizando o idioma"), <Coment user="thimdk6" likes={1} size={50} texto={<>Preciso comentar pq quero deixar claro que essa aula não é só sobre inglês, <span style={{ color: "var(--tx)", fontWeight: 800 }}>é sobre aprendizado. MUITO BOM!</span></>} />],
        ]} />
      </Meio>
      <Meio top={1610}><Reveal d={at("que estão destravando")}><Rotulo cor={CINZA} size={30}>comentários reais</Rotulo></Reveal></Meio>
    </Tela>
  );
};
