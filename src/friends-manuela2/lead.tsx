// LEAD + APRESENTAÇÃO do MARCOS (07/12/2026). Mesmo motion da VSL da Manuela (kit Friends BR), cenas que a lead dele pede:
// vindas da LATAM (c1 em espanhol, que é a tradução desta mesma lead) e do Netflix Trick (apresentação dele), textos em português.
// at() = palavras EXATAS dele (words.ts = whisper do vídeo no ar). Uma ideia por quadro; o que é dito em sequência TROCA no mesmo lugar.
import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Chave, Visto, Seta, Conta, useLin, useP, useTx } from "./tema";
import { EsforcoEps, TK, Player, SubES, SubCola, useClipT, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Leitura, VERM, CINZA, ROXO, useAt, CLIPS } from "./kit";

// 6,0 — por que funciona: a tradução mental desliga
export const Traducao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const off = at("desliga a tradução mental");
  const on = 1 - useLin(off, 7);
  const apagado = f >= off + 4;
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="por que funciona" top={150}>
        <TK t="Tradução mental" d={0} size={104} />
        <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 14 }}>
          <Chave on={on} w={300} corOn={CINZA} />
          <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 64, letterSpacing: 6, color: apagado ? VERM : CINZA }}>{apagado ? "OFF" : "ON"}</div>
        </div>
      </Cabeca>
      <Meio top={720} style={{ gap: 0 }}>
        <Chip size={76} fundo="#15171C">it's just some guy</Chip>
        <div style={{ height: 300, position: "relative", width: 900, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ position: "absolute", left: 449, top: 12, width: 4, height: 276, background: apagado ? VERM : "var(--tr)" }} />
          <div style={{ position: "relative", opacity: apagado ? 0.35 : 1 }}>
            <Chip size={50} cor={CINZA} fundo="#0E1014" borda="var(--tr)"><Riscado d={off + 2}>traduzir pro português primeiro</Riscado></Chip>
          </div>
        </div>
        <Pop d={at("adquirir o idioma")}><Chip size={76} fundo={ROXO} borda={ROXO} cor="#fff">você simplesmente entende</Chip></Pop>
      </Meio>
      <Meio top={1480}><Reveal d={at("adquirir o idioma", de, true) - 22}><Sub size={58}>O seu cérebro <span style={{ color: "var(--tx)", fontWeight: 800 }}>adquire</span> o idioma</Sub></Reveal></Meio>
    </Tela>
  );
};

// 12,3 — a mesma cena outra vez: o ouvido refina
export const Repeticao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const fim = at("cada vez melhor", de, true);
  const claro = interpolate(f, [0, fim], [0, 1], { extrapolateRight: "clamp" });
  const { tc } = useClipT("c2", 0);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="repetição" top={150}><TK t="A mesma cena. *De novo.*" d={0} size={104} /></Cabeca>
      <Meio top={520}><Player clip="c2" w={1000} rep barra={tc / CLIPS.c2.dur} sub={<SubCola clip="c2" claro={claro} size={46} />} /></Meio>
      <Meio top={1190} style={{ gap: 26 }}>
        <Rotulo cor={CINZA} size={34}>o que o seu ouvido pega</Rotulo>
        <Barra v={0.1 + claro * 0.86} w={900} h={34} />
        <Giga size={210}><Conta d={0} dur={fim} de={10} ate={96} sufixo="%" /></Giga>
      </Meio>
    </Tela>
  );
};

// 18,2 — o embolado: tudo grudado → separa
export const Embolado: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const some = at("desaparecer");
  const p = useP(some, 12);
  const corre = interpolate(f, [0, some], [60, -2300], { extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot={f < some ? "como o inglês soa hoje" : "depois do truque"} rotCor="#fff" top={150}>
        {f < some ? <TK t="Tudo *embolado*" d={0} size={124} acento="#fff" /> : <Pop d={some}><Titulo size={124}>Nítido</Titulo></Pop>}
      </Cabeca>
      {f < some ? (
        <>
          <div style={{ position: "absolute", top: 640, left: corre, whiteSpace: "nowrap", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 210, letterSpacing: -10, color: "var(--tx)", filter: "blur(5px)" }}>theresnothingtotellitsjustsomeguyiworkwith</div>
          <Meio top={1010}><Slot itens={[[at("tudo grudado"), <Chip size={60} fundo="rgba(0,0,0,.4)">tudo grudado</Chip>], [at("rápido demais"), <Chip size={60} fundo="rgba(0,0,0,.4)">rápido demais</Chip>]]} /></Meio>
        </>
      ) : (
        <div style={{ position: "absolute", left: "50%", top: 600, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
          {["There's nothing", "to tell,", "it's just some guy", "I work with."].map((l, i) => {
            const q = interpolate(p, [i * 0.14, i * 0.14 + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <div key={i} style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 104, letterSpacing: -4, lineHeight: 1.04, whiteSpace: "nowrap", color: "var(--tx)", opacity: q, transform: `translateX(${(1 - q) * -40}px)` }}>{l}</div>;
          })}
        </div>
      )}
    </Tela>
  );
};

// 23,2 — a primeira meta: 1 episódio, 100 % em inglês, sem legenda
export const PrimeiroEp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const sem = at("sem legenda");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="a sua primeira meta" top={150}><TK t="O seu primeiro *episódio*" d={0} size={112} /></Cabeca>
      <Meio top={500}>
        <Player clip="c0" ini={2} w={1000} tag="Episódio 1" barra={null}>
          {f >= sem && <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, display: "flex", justifyContent: "center" }}><Pop d={sem}><Chip size={46} fundo="rgba(0,0,0,.72)" cor="#fff">legenda: OFF</Chip></Pop></div>}
        </Player>
      </Meio>
      <Meio top={1130} style={{ gap: 8 }}>
        <Pop d={at("100%")}><Giga size={300}><Conta d={at("100%")} dur={16} ate={100} sufixo="%" /></Giga></Pop>
        <Slot itens={[
          [at("inglês sem", de), <Sub size={64}>em inglês</Sub>],
          [sem, <Sub size={64}>sem legenda</Sub>],
          [at("em questão de dias"), <Sub size={72}><span style={{ color: VERM, fontWeight: 800 }}>dias</span>, não <Riscado d={at("não de anos")}>anos</Riscado></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// 29,1 — alunos que largaram a aula presencial nos Estados Unidos
export const AulaEUA: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const larga = at("E pararam com as aulas presenciais");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="os nossos alunos" top={150}>
        <Slot itens={[[0, <TK t="Aulas *presenciais*" d={0} size={104} />], [at("Nos Estados Unidos"), <Titulo size={108}>nos <span style={{ color: VERM }}>Estados Unidos</span></Titulo>], [larga, <Titulo size={108}><Riscado d={larga + 3}>Aulas presenciais</Riscado></Titulo>]]} />
      </Cabeca>
      <Meio top={480}>
        <div style={{ position: "relative", filter: f >= larga + 6 ? "grayscale(1) brightness(.55)" : undefined }}>
          <Clipe nome="sala2" w={1000} h={600} seg={9} />
        </div>
      </Meio>
      <Meio top={1150} style={{ gap: 30 }}>
        {f >= larga && <Seta d={larga + 4} x1={540} y1={-50} x2={540} y2={20} curva={0} cor={VERM} />}
        <Pop d={at("esse mesmo truque")}><div style={{ marginTop: 50 }}><Player clip="c1" w={640} tag="esse mesmo truque" barra={null} /></div></Pop>
      </Meio>
    </Tela>
  );
};

// 37,3 — o 2º episódio fica mais fácil
export const Segundo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const e2 = at("o segundo episódio");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="o que acontece no episódio 2" top={130}>
        <Slot itens={[[0, <TK t="Episódio 1: *tudo é novo*" d={0} size={96} />], [e2, <Titulo size={96}>Episódio 2: <span style={{ color: VERM }}>você já conhece quase tudo</span></Titulo>], [at("Vai ficar muito mais fácil"), <Titulo size={104}>Muito <span style={{ color: VERM }}>mais fácil</span></Titulo>], [at("Vai ficar muito, muito"), <Titulo size={104}>Muito, <span style={{ color: VERM }}>muito</span> mais fácil</Titulo>]]} />
      </Cabeca>
      <Meio top={560}><EsforcoEps linhas={[{ d: 0, ep: "EPISÓDIO 1", v: 1, rot: "difícil" }, { d: e2, ep: "EPISÓDIO 2", v: 0.42, rot: "mais fácil" }, { d: at("Vai ficar muito, muito"), ep: "EPISÓDIO 3", v: 0.16, rot: "muito mais fácil" }]} /></Meio>
    </Tela>
  );
};

// 47,1 — entende de primeira → inglês operacional
export const DePrimeira: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const op = at("o seu inglês já vai ser totalmente");
  const f = useCurrentFrame();
  return (
    <Tela fundo={f >= op ? FUNDO_QUENTE : FUNDO}>
      <Cabeca rot={f >= op ? "e quando isso acontecer" : "as palavras se repetem"} rotCor={f >= op ? "#fff" : CINZA} top={150}>
        <Slot itens={[[0, <TK t="Entendeu. *De primeira.*" d={0} size={104} />], [op, <Titulo size={132}>Totalmente operacional</Titulo>]]} />
      </Cabeca>
      <Meio top={560}><Player clip="c5" w={1000} tag="primeira vez ouvindo" tagCor="rgba(0,0,0,.7)" barra={null} sub={<SubES clip="c5" tc={99} size={52} />} /></Meio>
      <Meio top={1230}><Pop d={at("de primeira")}><div style={{ display: "flex", alignItems: "center", gap: 26 }}><Visto d={at("de primeira") + 3} size={110} cor="#fff" grossura={16} /><Sub size={70} cor="#fff">você entendeu tudo</Sub></div></Pop></Meio>
    </Tela>
  );
};

// 54,1 — o que é "operacional"
export const Operacional: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const dia = at("E essa própria imersão");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="inglês operacional" top={150}><TK t="Você já consegue" d={0} size={112} /></Cabeca>
      <Meio top={470}>
        <Slot itens={[
          [0, <Clipe nome="tv" w={1000} h={760} rot="assistir filmes sem legenda" seg={3} />],
          [at("conversar em inglês"), <Clipe nome="ligacao" w={1000} h={760} rot="conversar em inglês" seg={3} />],
          [at("ler livros"), <Clipe nome="estudo" w={1000} h={760} rot="ler livros em inglês" seg={3} />],
        ]} />
      </Meio>
      <Meio top={1330} style={{ gap: 26 }}>
        <Reveal d={dia}><Sub size={62}>mais fluente <span style={{ color: VERM, fontWeight: 800 }}>a cada dia</span></Sub></Reveal>
        <Reveal d={dia}><Barra v={useLin(dia, 80) * 0.9 + 0.1} w={900} h={30} /></Reveal>
      </Meio>
    </Tela>
  );
};

// 85,7 — "e hoje eu sou completamente viciado em inglês": o nome digitando + carimbo (mesmo motion do crachá da Manuela)
export const Nome: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const vic = at("viciado em inglês");
  const nome = "Marcos Lobão";
  const n = Math.max(0, Math.min(nome.length, Math.floor(f * 1.6)));
  const cursor = Math.floor(f / 8) % 2 === 0;
  const st = spring({ frame: f - vic, fps, config: { damping: 11, stiffness: 220, mass: 0.6 } });
  const [l1, l2] = [nome.slice(0, Math.min(n, 6)), n > 7 ? nome.slice(7, n) : ""];
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <div style={{ position: "absolute", left: 80, right: 60, top: 470 }}>
        <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: "rgba(255,255,255,.7)", marginBottom: 18 }}>PRAZER, MEU NOME É</div>
        <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 168, lineHeight: 0.94, letterSpacing: -8, color: "#fff" }}>
          {l1}{n <= 6 && cursor && <span style={{ color: "#C9B8FF" }}>|</span>}<br />{l2}{n > 6 && n < nome.length && cursor && <span style={{ color: "#C9B8FF" }}>|</span>}
        </div>
      </div>
      {f >= vic && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 980, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `rotate(-6deg) scale(${interpolate(st, [0, 1], [2.2, 1])})`, opacity: Math.min(1, st * 2), border: "10px solid #fff", borderRadius: 26, padding: "14px 40px 18px", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 88, letterSpacing: 4, color: "#fff", boxShadow: "0 30px 70px -20px rgba(0,0,0,.45)", whiteSpace: "nowrap" }}>VICIADO EM INGLÊS</div>
        </div>
      )}
    </Tela>
  );
};

// 87,9 — vendedor numa empresa dos EUA sem sair do Brasil
export const Vendedor: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="sem nunca ter viajado pra fora" top={150}><TK t="Vendendo pra *americanos*" d={0} size={112} /></Cabeca>
      <Meio top={470}><Clipe nome="ligacao" w={1000} h={760} rot="pelo telefone, em inglês" seg={9} d={0} /></Meio>
      <Meio top={1310} style={{ gap: 22 }}>
        <Reveal d={at("em uma empresa nos Estados Unidos")}><Chip size={56}>numa empresa dos Estados Unidos</Chip></Reveal>
        <Reveal d={at("home office")}><Chip size={56} fundo={ROXO} borda={ROXO} cor="#fff">daqui do Brasil, home office</Chip></Reveal>
      </Meio>
    </Tela>
  );
};

// 105,5 — o vídeo polêmico (o VÍDEO REAL do YouTube, recorte da câmera dele)
export const Polemico: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nome = at("Isso é Sem Graça");
  const T = useTx();
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="o meu canal" top={130}><TK t="Um dos vídeos mais *polêmicos*" d={0} size={94} /></Cabeca>
      <Meio top={430}>
        <div style={{ width: 900, borderRadius: 14, overflow: "hidden", background: T.painel, border: "1.5px solid " + T.fio }}>
          <div style={{ position: "relative" }}>
            <Clipe nome="youtube" w={900} h={760} seg={11} style={{ borderRadius: 0, boxShadow: "none" }} />
            <Leitura style={{ left: 30, top: 26 }}>O VÍDEO DE VERDADE</Leitura>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 8, background: "rgba(255,255,255,.25)" }}><div style={{ width: "34%", height: "100%", background: "#FF0033" }} /></div>
          </div>
          <div style={{ padding: "28px 34px 32px", minHeight: 250 }}>
            <Reveal d={nome}><div style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 58, lineHeight: 1.12, color: "var(--tx)", letterSpacing: -1.5 }}>Isso é sem graça, mas me deixou fluente</div></Reveal>
            <Reveal d={nome + 10}><div style={{ fontFamily: FONTE.mono, fontWeight: 500, fontSize: 34, letterSpacing: 1, color: CINZA, marginTop: 16 }}>420.683 visualizações · 976 comentários</div></Reveal>
          </div>
        </div>
      </Meio>
    </Tela>
  );
};

// 0,0 — embaixo do HOOK (ele em tela cheia + celular) não aparece nada: fundo só pra não piscar
export const Vazio: React.FC<CP> = () => <Tela fundo={FUNDO}>{null}</Tela>;
