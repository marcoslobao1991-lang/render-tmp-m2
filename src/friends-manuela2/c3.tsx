// LOTE 3 — PRUEBA + OFERTA (VSL Friends LATAM): audio REAL del alumno, qué trae el entrenamiento, el app haciendo (oído y habla), precio US$ 49, fases.
// Base: netflix-trick/c3.tsx. El app aparece RECREADO en código (AppOuvido/AppFala/AppSeries en español, serie Friends) dentro del iPhone: la grabación real tiene la interfaz en portugués.
import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, FUNDO_VERDE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Traco, Celular, useLin, useNa } from "./tema";
import { useTx, ROXO, useAt, TK, Player, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Coment, Painel, AudioMsg, Botao, Item, AppOuvido, AppFala, AppSeries, SERIES, VERM, VERDE, CINZA } from "./kit";
import { ALUNO } from "./legenda";
import { INS } from "./cortes";
import { PRECO, PRECO_TXT, A_VISTA } from "./preco";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "#fff" }) => { const { tx } = useTx(); return <span style={{ color: tx(cor), fontWeight: 800 }}>{children}</span>; };
const USD = `R$ ${PRECO_TXT}/mês`;
// iPhone con el app: troca de tela en cada palabra (corte seco, sin animar de nuevo)
const Tel: React.FC<{ w?: number; children: React.ReactNode }> = ({ w = 560, children }) => <Celular w={w} seco>{children}</Celular>;

// el audio REAL del alumno (portugués, subtítulo grande en español). La frase "Mira lo que este alumno…" es AVATAR.
export const Aluno: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const na = useNa(de);
  const f = useCurrentFrame();
  const ini = na(INS[0]), fim = na(INS[1]);
  const p = interpolate(f, [ini, fim], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const toca = f >= ini && f < fim;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="depois de começar o treino concentrado" top={150}>
        <Slot itens={[[0, <TK t="O que *esse aluno* mandou pra gente" d={0} size={100} />], [ini, <Titulo size={100}>Largou a <span style={{ color: VERM }}>escola de inglês</span> nos EUA</Titulo>]]} />
      </Cabeca>
      <Meio top={560}><AudioMsg p={p} tocando={toca} /></Meio>
      <Meio top={960} style={{ gap: 22 }}>
        {f < ini ? (
          <>
            <Reveal d={at("ele mora nos Estados Unidos")}><Chip size={58}>mora nos <B>Estados Unidos</B></Chip></Reveal>
            <Reveal d={at("e estava fazendo aula presencial")}><Chip size={58}>fazia <B cor={VERM}>aulas presenciais</B> lá</Chip></Reveal>
          </>
        ) : (
          <div style={{ width: 980, minHeight: 420, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Slot itens={ALUNO.map(([a, , tx]) => [na(a), <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 100, lineHeight: 1.06, letterSpacing: -4, color: "var(--tx)", textAlign: "center", textWrap: "balance" } as React.CSSProperties}>“{tx}”</div>] as [number, React.ReactNode])} />
          </div>
        )}
      </Meio>
      {f >= ini && <Meio top={1480}><Rotulo cor={CINZA} size={32}>áudio real do aluno</Rotulo></Meio>}
    </Tela>
  );
};

// es solo un ejemplo
export const Exemplo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="e esse é só um exemplo" top={150}>
        <Slot itens={[[0, <TK t="As mensagens que a gente *recebe*" d={0} size={112} />], [at("E isso pode acontecer com você também"), <Titulo size={112}>Pode acontecer <span style={{ color: VERM }}>com você</span> também</Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [0, <Coment user="cristina_b123santos" likes={4} size={62} texto={<>Parabéns, este vídeo foi o melhor vídeo que já vi sobre como aprender o inglês... <span style={{ color: "var(--tx)", fontWeight: 800 }}>É só verdades</span></>} />],
          [at("quando começam a sentir a evolução"), <Coment user="alexandredantas89" likes={1} size={66} texto={<>Fiz o mesmo caminho para aprender! realmente essa tecnica <span style={{ color: "var(--tx)", fontWeight: 800 }}>funcionou muito bm.</span></>} />],
          [at("E isso pode acontecer com você também") + 20, <Coment user="celsorocha514" likes={4} size={66} texto={<>Exelente , o que aprendi com filmes <span style={{ color: "var(--tx)", fontWeight: 800 }}>nunca mais esqueci.</span></>} />],
        ]} />
      </Meio>
      <Meio top={1380}><Rotulo cor={CINZA} size={32}>comentários reais</Rotulo></Meio>
    </Tela>
  );
};

// qué esperar del entrenamiento
export const OQue: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={470} style={{ gap: 50 }}>
        <Rotulo cor="#fff" size={36}>talvez você esteja se perguntando</Rotulo>
        <Pop d={at("tá, mas o que eu posso esperar") - 4} from={0.85}><Giga size={180} cor="#fff" style={{ lineHeight: 1 }}>O que eu<br />recebo?</Giga></Pop>
        <Reveal d={at("do treinamento da Fluency Route")}><Sub size={66} cor="#fff">dentro do treinamento da <B>Fluency Route</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// una meta clara: los 5 primeros episodios y discursos
export const MetaClara: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cinco = at("os seus primeiros cinco episódios");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="primeiro" top={150}>
        <Slot itens={[[0, <TK t="Uma meta real, clara e *sólida*" d={0} size={108} />], [at("faz você sentir a sua evolução a cada dia"), <Titulo size={108}>Evolução que você <span style={{ color: VERM }}>sente</span> todo dia</Titulo>], [cinco - 40, <Titulo size={104}>Os seus primeiros <span style={{ color: VERM }}>5 episódios</span> e discursos</Titulo>], [at("Porque depois disso"), <Titulo size={104}>O seu ouvido <span style={{ color: VERM }}>nunca mais vai ser o mesmo</span></Titulo>]]} />
      </Cabeca>
      <Meio top={600}>
        <div style={{ display: "flex", gap: 20 }}>
          {[1, 2, 3, 4, 5].map((n) => {
            const d = cinco + (n - 1) * 6;
            const on = f >= d;
            return (
              <div key={n} style={{ width: 176, height: 300, borderRadius: 26, background: on ? VERM : "#15171C", border: `1.5px solid ${on ? VERM : "var(--tr)"}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 40, letterSpacing: 3, color: on ? "#fff" : CINZA }}>EP</div>
                <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 150, lineHeight: 0.9, color: on ? "#fff" : CINZA }}>{n}</div>
              </div>
            );
          })}
        </div>
      </Meio>
      <Meio top={1010} style={{ gap: 26 }}>
        <Reveal d={at("100% em inglês", de + 8)}><Chip size={66}>100% em inglês</Chip></Reveal>
        <Reveal d={at("sem legenda", de + 8)}><Chip size={66} cor="#fff" fundo={ROXO} borda={ROXO}>sem legenda</Chip></Reveal>
      </Meio>
    </Tela>
  );
};

// y es solo el comienzo: series, discursos, bloques
const CartaoSerie: React.FC<{ fundo: string; nome: string }> = ({ fundo, nome }) => (
  <div style={{ position: "relative", width: 1000, height: 250, borderRadius: 30, overflow: "hidden", background: "#000", boxShadow: "0 0 0 1.5px rgba(255,255,255,.14)" }}>
    <Img src={staticFile(`img/${fundo}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,.85), rgba(0,0,0,.1) 78%)" }} />
    <div style={{ position: "absolute", left: 44, bottom: 40, fontFamily: FONTE.tit, fontWeight: 800, fontSize: 80, letterSpacing: -3, color: "#fff" }}>{nome}</div>
    <div style={{ position: "absolute", left: 46, top: 38, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 30, letterSpacing: 3, color: "rgba(255,255,255,.85)" }}>TEMPORADAS COMPLETAS</div>
  </div>
);
export const Conteudo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const sr = at("você vai ter acesso a todas as temporadas");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="e isso é só o começo" top={150}>
        <Slot itens={[
          [0, <TK t="O treinamento *não para*" d={0} size={104} />],
          [sr, <Titulo size={106}>Temporadas <span style={{ color: VERM }}>completas</span></Titulo>],
          [at("discursos inteiros prontos"), <Titulo size={110}>Discursos <span style={{ color: VERM }}>enteros</span></Titulo>],
          [at("os principais blocos essenciais"), <Titulo size={106}>Os <span style={{ color: VERM }}>blocos essenciais</span></Titulo>],
          [at("e todo o material que vai te colocar"), <Titulo size={104}>Fluência essencial em <span style={{ color: VERM }}>tempo recorde</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={560}>
        <Slot itens={[
          [0, <Player clip="c0" ini={6} w={1000} barra={null} />],
          [sr, (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
              <div style={{ display: "flex", gap: 24 }}>
                {SERIES.map(([img, nome], i) => <Pop key={nome} d={sr + i * 6} from={0.85}><div style={{ width: 310, height: 465, borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 60px -24px rgba(0,0,0,.6)", transform: `rotate(${(i - 1) * 2}deg)` }}><Img src={staticFile(`img/${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div></Pop>)}
              </div>
              <Pop d={sr + 20}><Chip size={56} cor="#fff" fundo={ROXO} borda={ROXO}>temporadas completas</Chip></Pop>
            </div>
          )],
          [at("discursos inteiros prontos"), <Clipe nome="discurso" w={1000} h={760} rot="prontos pra treinar" seg={4} />],
          [at("os principais blocos essenciais"), (
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, width: 980 }}>
              {["what's up?", "I have to", "let's go", "come on", "no way", "the thing is", "really?", "right now"].map((b) => <Chip key={b} size={70}>{b}</Chip>)}
            </div>
          )],
        ]} />
      </Meio>
    </Tela>
  );
};

// todo dentro del app: el APP HACIENDO (repetición, repaso, guion EN/ES, audios, clases, organizado)
export const AppEntrega: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cont = at("com material de repetição continuada"), esp = at("material de repetição espaçada"), gui = at("scripts completos em inglês"), es = at("e português", de + 5), aud = at("áudios de treino"), cls = at("e aulas complementares"), org = at("E o melhor: tudo organizado");
  const tela = f >= org ? <AppSeries d={org} /> : f >= cls ? <AppSeries d={cls} /> : f >= aud ? <AppOuvido clip="c4" d={aud} n={6} ouvido={6} nota={3} /> : f >= es ? <AppOuvido clip="c1" d={gui} n={2} ouvido={2} modo="en" /> : f >= gui ? <AppOuvido clip="c1" d={gui} n={2} ouvido={2} modo="es" /> : f >= esp ? <AppOuvido clip="c2" d={esp} n={3} ouvido={3} nota={2} /> : f >= cont ? <AppOuvido clip="c1" d={cont} n={1} /> : <AppSeries d={0} />;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="dentro do app da Fluency Route" top={130}>
        <Slot itens={[
          [0, <TK t="Tudo, *num app só*" d={0} size={104} />],
          [cont, <Titulo size={100}>Repetição <span style={{ color: VERM }}>continuada</span></Titulo>],
          [esp, <Titulo size={100}>Repetição <span style={{ color: VERM }}>espaciada</span></Titulo>],
          [gui, <Titulo size={100}>Scripts <span style={{ color: VERM }}>em inglês e português</span></Titulo>],
          [aud, <Titulo size={100}>Áudios de <span style={{ color: VERM }}>treino</span></Titulo>],
          [cls, <Titulo size={100}>Aulas <span style={{ color: VERM }}>complementarias</span></Titulo>],
          [org, <Titulo size={100}>Passo a passo. <span style={{ color: VERM }}>Sem enrolação.</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={420}><Tel>{tela}</Tel></Meio>
    </Tela>
  );
};

// el plan de vuelo: cruzaste la línea, no se detiene
export const PlanoVoo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const cruza = at("cruzar essa linha");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="esse é o seu" top={150}><TK t="Plano de voo até a *fluência essencial*" d={0} size={104} /></Cabeca>
      <div style={{ position: "absolute", left: 80, top: 560, width: 920, height: 760 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, borderTop: "5px dashed var(--tr)" }} />
        <div style={{ position: "absolute", right: 0, top: 236, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 38, letterSpacing: 3, color: "var(--tx)" }}>FLUÊNCIA ESSENCIAL</div>
        <div style={{ position: "absolute", left: 0, bottom: -60, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 38, letterSpacing: 3, color: CINZA }}>HOJE</div>
        <Traco d={6} dur={cruza - 6} w={16} cor={VERM} path="M0,740 C260,730 420,600 560,360 S760,60 900,10" />
        <Pop d={cruza} style={{ position: "absolute", left: 540, top: 260 }}><div style={{ width: 80, height: 80, borderRadius: "50%", background: "#fff", border: `12px solid ${VERM}`, boxSizing: "border-box" }} /></Pop>
      </div>
      <Meio top={1420}><Reveal d={at("você entra num ciclo de evolução")}><Sub size={66}>um ciclo de evolução que <B cor={VERM}>não para mais</B></Sub></Reveal></Meio>
    </Tela>
  );
};

// entrenamiento de HABLA: graba, compara, nota de la IA por palabra
const FALA: [string, number][] = [["There's", 92], ["nothing", 88], ["to", 95], ["tell,", 64], ["it's", 90], ["just", 86], ["some", 91], ["guy", 70], ["I", 96], ["work", 84], ["with.", 93]];
export const Fala: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const grava = at("onde você consegue gravar a sua fala"), nota = at("feedback de pronúncia com inteligência");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="a gente não vai parar por aqui" top={130}>
        <Slot itens={[
          [0, <TK t="Treina também a sua *fala*" d={0} size={100} />],
          [at("É por isso que, dentro do nosso aplicativo"), <Titulo size={98}>Pronúncia e <span style={{ color: VERM }}>conversação</span></Titulo>],
          [grava, <Titulo size={104}>Grava <span style={{ color: VERM }}>a sua voz</span></Titulo>],
          [at("e comparar com a voz original"), <Titulo size={100}>Compara com o <span style={{ color: VERM }}>original</span></Titulo>],
          [nota - 20, <Titulo size={100}>Feedback com <span style={{ color: VERM }}>IA</span></Titulo>],
          [at("onde você está bem"), <Titulo size={100}>Onde você está <span style={{ color: VERDE }}>bien</span></Titulo>],
          [at("e onde você precisa melhorar"), <Titulo size={100}>E onde <span style={{ color: "#F5A524" }}>melhorar</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={440}><Tel w={600}><AppFala clip="c1" d={0} grava={grava} nota={nota} palavras={FALA} /></Tel></Meio>
    </Tela>
  );
};
export const Shadowing: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const um = at("Então você começa a perceber como uma coisa");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="treinos de shadowing" top={130}>
        <Slot itens={[
          [0, <TK t="Com os *mesmos episódios*" d={0} size={104} />],
          [um, <Titulo size={104}>Uma coisa <span style={{ color: VERM }}>ajuda a outra</span></Titulo>],
          [at("E tudo isso pensado dentro do inglês essencial"), <Titulo size={104}>Pensado no <span style={{ color: VERM }}>inglês essencial</span></Titulo>],
          [at("e que vai te dar a alavancagem"), <Titulo size={104}>A alavancagem pra aprender <span style={{ color: VERM }}>muito mais rápido</span></Titulo>],
        ]} />
      </Cabeca>
      <div style={{ position: "absolute", left: 40, top: 500, display: "flex", gap: 40, alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}><Tel w={480}><AppOuvido clip="c1" d={0} n={1} ouvido={1} modo="es" /></Tel><Rotulo cor="#fff" size={36}>o seu ouvido</Rotulo></div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}><Tel w={480}><AppFala clip="c1" d={0} grava={10} nota={um} palavras={FALA} /></Tel><Rotulo cor="#fff" size={36}>a sua fala</Rotulo></div>
      </div>
    </Tela>
  );
};

// por qué tanta gente sigue estancada durante años
const Caro: React.FC<{ rot: string; valor: string; un?: string; linha: React.ReactNode }> = ({ rot, valor, un, linha }) => (
  <Painel w={980} pad={56}>
    <Rotulo cor={CINZA} size={34} style={{ textAlign: "left" }}>{rot}</Rotulo>
    <div style={{ display: "flex", alignItems: "baseline", gap: 18, margin: "24px 0 20px" }}>
      <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 112, letterSpacing: -5, lineHeight: 1, color: "var(--tx)", whiteSpace: "nowrap" }}>{valor}</div>
      {un && <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 56, color: CINZA }}>{un}</div>}
    </div>
    <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 58, lineHeight: 1.18, color: "var(--tx2)" }}>{linha}</div>
  </Painel>
);
export const Travados: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="é só olhar ao seu redor" top={150}>
        <Slot itens={[[0, <TK t="Por que tanta gente continua *travada*" d={0} size={100} />], [at("E não é falta de esforço"), <Titulo size={108}>Não é falta de <span style={{ color: CINZA }}>esfuerzo</span></Titulo>], [at("é falta do método certo"), <Titulo size={108}>É o <span style={{ color: VERM }}>método</span></Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [at("Curso tradicional, que cobra"), <Caro rot="curso tradicional" valor="R$ 500 a 800" un="/ mês" linha={<>durante <B>anos</B>, decorando regra que não serve</>} />],
          [at("Ou aula presencial, que parece"), <Caro rot="aulas presenciais" valor="Conteúdo novo" linha={<>toda semana, e você não domina nem <B>o básico</B></>} />],
          [at("Ou pior, gente que já gastou"), <Caro rot="curso e viagem" valor="R$ 10 a 15 mil" linha={<>e ainda <B>trava</B> na hora de pedir um café</>} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// podríamos cobrar 3 mil (25/11: o "no vas a pagar 3 mil / 1.500" foi pra Baixa, em c3b.tsx, depois da pilha e do avatar "compromiso")
export const Poderia: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="a gente podia cobrar" top={150}>
        <Slot itens={[
          [0, <TK t="Por um método que *funciona de verdade*" d={at("por um método que realmente funciona") - 10} size={100} />],
          [at("Um resultado sólido"), <Titulo size={100}>Que você sente no <span style={{ color: VERM }}>ouvido</span> e na <span style={{ color: VERM }}>boca</span></Titulo>],
          [at("valeria cada centavo"), <Titulo size={104}>Valeria <span style={{ color: VERM }}>cada centavo</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={640} style={{ gap: 50 }}>
        <Pop d={at("cobrar 2, 3 mil reais")} from={0.8}><Giga size={170} cor="#fff" style={{ whiteSpace: "nowrap" }}>R$ 3.000</Giga></Pop>
      </Meio>
    </Tela>
  );
};
export const Preco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const menos = at("Menos do que o preço de um único livro");
  const v = useLin(at("É isso mesmo.") + 6, 16);
  return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={230} style={{ gap: 10 }}>
        <Rotulo cor="#fff" size={36}>o treinamento completo</Rotulo>
        <Pop d={at("por apenas 12 vezes de") + 14} from={0.7}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}><div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 96, letterSpacing: -3, color: "#fff" }}>12x de</div><div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 14, whiteSpace: "nowrap" }}><span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 110, color: "#fff", marginTop: 40 }}>R$</span><Giga size={300} cor="#fff" style={{ lineHeight: 1 }}>{PRECO_TXT}</Giga></div></div></Pop>
        <Reveal d={at("por apenas 12 vezes de")}><div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 72, letterSpacing: -2, color: "var(--tx)" }}>ou R$ {A_VISTA} à vista</div></Reveal>
      </Meio>
      <Meio top={1060} style={{ gap: 26 }}>
        <Reveal d={at("É isso mesmo.")}>
          <div style={{ width: 940, background: "rgba(0,0,0,.28)", borderRadius: 30, padding: "40px 44px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 26 }}>
            {[["um mês de curso tradicional", 1, "R$ 500+", "var(--tr)"], ["o seu treinamento completo", PRECO / 500, USD, "#fff"]].map(([r, w, val, cor]) => (
              <div key={r as string}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTE.sans, fontWeight: 700, fontSize: 42, color: "var(--tx)", marginBottom: 12 }}><span>{r}</span><span>{val}</span></div>
                <Barra leitura={false} v={(w as number) * v} w={852} h={38} cor={cor as string} fundo="rgba(0,0,0,.25)" />
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal d={menos}><Sub size={56} cor="#fff">menos que <B>um livro didático</B> ou um <B>jantar de fim de semana</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// no estás comprando un curso
export const NaoCurso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nc = at("você não está comprando um curso");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot={`por ${USD}`} top={150}><Titulo size={108}>Você não está comprando <Riscado d={nc + 18} h={14}>um curso</Riscado></Titulo></Cabeca>
      <Meio top={620} style={{ gap: 26 }}>
        <Item d={at("Você está recebendo todos os treinos")} size={60}>Todos os <B cor={VERM}>treinos concentrados</B> que você precisa</Item>
        <Item d={at("e contratando a gente como o seu Personal")} size={60}>O seu <B cor={VERM}>Personal English Trainer</B></Item>
        <Item d={at("Dentro de um método de treino")} size={60}>Com você até a <B cor={VERM}>fluência essencial</B> suceda</Item>
        <Item d={at("E tudo seguindo as fases naturais")} size={60}>Seguindo as <B cor={VERM}>fases naturais</B> da sua evolução</Item>
      </Meio>
    </Tela>
  );
};

// clic en el botón
export const Clique: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="faça a sua inscrição agora" top={150}><TK t="Clica no *botão aqui embaixo*" d={0} size={116} /></Cabeca>
      <Meio top={600} style={{ gap: 40 }}>
        <svg width="140" height="220" viewBox="0 0 70 110" style={{ transform: `translateY(${Math.sin(f / 5) * 14}px)` }}><path d="M35 6v86M8 66l27 30 27-30" fill="none" style={{ stroke: VERM }} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <Botao seta={false} />
      </Meio>
      <Meio top={1190}>
        <Reveal d={at("você vai ser direcionado pra Kiwify")}>
          <Painel w={940} pad={46} style={{ display: "flex", alignItems: "center", gap: 34 }}>
            <svg width="100" height="100" viewBox="0 0 24 24" fill="none" style={{ stroke: "var(--tx)" }} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z" /></svg>
            <div>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 66, color: "var(--tx)", letterSpacing: -2 }}>Pagamento seguro · Kiwify</div>
              <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 44, color: CINZA, marginTop: 8 }}>uma das maiores plataformas de produto digital do Brasil</div>
            </div>
          </Painel>
        </Reveal>
      </Meio>
    </Tela>
  );
};

// las 3 fases
const Abas: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ display: "flex", gap: 16 }}>
    {[1, 2, 3].map((i) => <div key={i} style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 44, letterSpacing: 3, padding: "16px 36px", borderRadius: 60, background: i === n ? VERM : "rgba(255,255,255,.07)", color: i === n ? "#fff" : CINZA, border: "1.5px solid var(--tr)" }}>FASE {i}</div>)}
  </div>
);
export const Fases: React.FC<CP> = () => (
  <Tela fundo={FUNDO_QUENTE}>
    <Meio top={520} style={{ gap: 50 }}>
      <Rotulo cor="#fff" size={36}>o que você recebe entrando agora</Rotulo>
      <Giga size={200} cor="#fff" style={{ lineHeight: 0.98 }}>3 fases</Giga>
      <Abas n={0} />
    </Meio>
  </Tela>
);
export const Fase1: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const proc = at("É aqui que você começa o processo"), ref = at("O seu ouvido vai ser lapidado");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={110} style={{ gap: 24 }}>
        <Abas n={1} />
        <Slot itens={[[0, <TK t="Treinos de *ouvido*" d={0} size={110} />], [proc, <Titulo size={100}>Destrava o seu <span style={{ color: VERM }}>listening</span></Titulo>], [ref, <Titulo size={96}>Até parar de soar <span style={{ color: VERM }}>rápido demais</span></Titulo>]]} />
      </Meio>
      <Meio top={520}><Tel w={560}>{f >= ref ? <AppOuvido clip="c2" d={ref} n={3} ouvido={3} modo="es" /> : f >= proc ? <AppOuvido clip="c1" d={proc} n={1} nota={2} /> : <AppSeries d={0} />}</Tel></Meio>
    </Tela>
  );
};
export const Fase2: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const grava = at("onde você vai fazer literalmente"), nota = at("com feedback de pronúncia em tempo real");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={110} style={{ gap: 24 }}>
        <Abas n={2} />
        <Slot itens={[[0, <TK t="Treinos de *fala*" d={0} size={110} />], [at("É hora de destravar a boca"), <Titulo size={100}>Destrava a <span style={{ color: VERM }}>boca</span></Titulo>], [grava, <Titulo size={100}>Imita como falam os <span style={{ color: VERM }}>nativos</span></Titulo>], [at("Pra soltar a frase inteira"), <Titulo size={100}>A frase inteira, no <span style={{ color: VERM }}>automático</span></Titulo>], [nota - 30, <Titulo size={100}>Feedback com <span style={{ color: VERM }}>IA</span> em tempo real</Titulo>]]} />
      </Meio>
      <Meio top={520}><Tel w={560}><AppFala clip="c1" d={0} grava={grava} nota={nota} palavras={FALA} /></Tel></Meio>
    </Tela>
  );
};
export const Fase3: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nada = at("É nessa hora que o inglês");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={110} style={{ gap: 24 }}>
        <Abas n={3} />
        <Slot itens={[[0, <TK t="A rota pra *imersão*" d={0} size={110} />], [at("você expande pro que você realmente"), <Titulo size={100}>Pro que você <span style={{ color: VERM }}>gosta</span></Titulo>], [at("tudo sem legenda"), <Titulo size={106}>Tudo <span style={{ color: VERM }}>sem legenda</span></Titulo>], [at("De um jeito que você consegue"), <Titulo size={100}>No seu <span style={{ color: VERM }}>dia a dia</span></Titulo>], [nada, <Titulo size={86}>Nem parece mais que <Riscado d={nada + 30}>estuda</Riscado></Titulo>]]} />
      </Meio>
      <Meio top={560}>
        <Slot itens={[
          [0, <Player clip="c3" w={1000} barra={null} />],
          [at("Filme, série, podcast"), <Clipe nome="tv" w={1000} h={800} rot="filmes" seg={2} />],
          [at("série, podcast"), <Player clip="c0" ini={10} w={1000} tag="séries" barra={null} />],
          [at("podcast, tudo sem"), <Clipe nome="fone" w={1000} h={800} rot="podcasts" seg={3} pos="50% 30%" />],
          [at("De um jeito que você consegue"), <Clipe nome="celular2" w={1000} h={800} rot="o que você ama" seg={8} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// el acceso completo
export const Acesso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const inc = at("E tudo isso já incluso");
  if (f >= inc) return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={420} style={{ gap: 20 }}>
        <Rotulo cor="#fff" size={38}>tudo isso, já incluso</Rotulo>
        <Pop d={at("por apenas 12 vezes de", de + 10)} from={0.7}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}><div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 96, letterSpacing: -3, color: "#fff" }}>12x de</div><div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 14, whiteSpace: "nowrap" }}><span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 110, color: "#fff", marginTop: 40 }}>R$</span><Giga size={300} cor="#fff" style={{ lineHeight: 1 }}>{PRECO_TXT}</Giga></div></div></Pop>
        <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 72, letterSpacing: -2, color: "var(--tx)" }}>ou R$ {A_VISTA} à vista</div>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="dentro do app da Fluency Route" top={150}><TK t="O seu *acesso completo*" d={0} size={120} /></Cabeca>
      <Meio top={500} style={{ gap: 22 }}>
        <Item d={at("com todo o material organizado")} size={58}>Todo o material, organizado</Item>
        <Item d={at("séries completas como Friends")} size={62}>Friends</Item>
        <Item d={at("Two and a Half Men")} size={62}>Two and a Half Men</Item>
        <Item d={at("How I Met Your Mother")} size={62}>How I Met Your Mother</Item>
        <Item d={at("e ainda integrado com inteligência")} size={58}>Integrado com <B cor={VERM}>IA</B></Item>
      </Meio>
    </Tela>
  );
};
