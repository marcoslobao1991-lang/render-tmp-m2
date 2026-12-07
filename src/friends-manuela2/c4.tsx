// LOTE 4 — GARANTÍAS + CIERRE (VSL Friends LATAM). Base: netflix-trick/c4.tsx. Las frases "Y ahora déjame contarte algo…", "Ahora la decisión es tuya." y "Eso es todo. ¡Hasta pronto!" son AVATAR.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, FUNDO_VERDE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Traco, Celular, Chave, useLin } from "./tema";
import { useTx, ROXO, useAt, TK, Chip, Giga, Cabeca, Meio, Sub, Painel, Botao, Item, Selo, AppSeries, VERM, CINZA } from "./kit";
import { PRECO, PRECO_TXT } from "./preco";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "#fff" }) => { const { tx } = useTx(); return <span style={{ color: tx(cor), fontWeight: 800 }}>{children}</span>; };
const USD = `R$ ${PRECO_TXT}`;

// lo que poca gente tiene el valor de ofrecer: salir del estancamiento, riesgo cero
export const Coragem: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const mis = at("a nossa missão é que você saia do platô");
  const dois = at("você tem duas garantias");
  const sai = at("destrave de vez");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="aqui na Fluency Route" top={150}>
        <Slot itens={[[0, <TK t="O que pouca gente *tem coragem de oferecer*" d={0} size={104} />], [mis, <Titulo size={108}>Sair do <span style={{ color: VERM }}>estancamiento</span></Titulo>], [at("e sinta o inglês entrando"), <Titulo size={108}>O inglês no <span style={{ color: VERM }}>automático</span></Titulo>], [dois, <Titulo size={116}><span style={{ color: VERM }}>2</span> garantias</Titulo>]]} />
      </Cabeca>
      {f < dois ? (
        <div style={{ position: "absolute", left: 90, top: 640, width: 900, height: 600 }}>
          <Traco d={mis} dur={24} w={16} cor={CINZA} path="M0,460 L470,460" />
          <Traco d={sai} dur={26} w={16} cor={VERM} path="M470,460 C600,460 700,300 900,40" />
          <Reveal d={mis + 10} style={{ position: "absolute", left: 0, top: 500 }}><Rotulo cor={CINZA} size={36}>o platô</Rotulo></Reveal>
          <Reveal d={sai + 10} style={{ position: "absolute", right: 0, top: -70 }}><Chip size={56} cor="#fff" fundo={ROXO} borda={ROXO}>desbloqueo</Chip></Reveal>
        </div>
      ) : (
        <Meio top={600} style={{ gap: 10 }}>
          <Rotulo cor={CINZA} size={38}>o seu risco</Rotulo>
          <Pop d={at("simplesmente em zero")} from={0.7}><Giga size={640} style={{ lineHeight: 0.95 }}>0</Giga></Pop>
        </Meio>
      )}
    </Tela>
  );
};

// garantía 1: 7 días incondicional
export const G7: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const como = at("Você entra hoje");
  const se = at("E se em até sete dias");
  const volta = at("é só pedir o reembolso");
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="garantia número um" rotCor="#fff" top={150}>
        <Slot itens={[[0, <TK t="Incondicional" d={at("uma garantia incondicional") - 4} size={130} acento="#fff" />], [como, <Titulo size={110}>Testa <span style={{ color: "var(--tx)" }}>todo</span></Titulo>], [se, <Titulo size={110}>Não é pra você?</Titulo>], [volta, <Titulo size={110}>O seu dinheiro de volta</Titulo>]]} />
      </Cabeca>
      <Meio top={500}>
        {f < volta ? <Selo n={7} rot="DIAS" d={at("garantia incondicional de sete dias") - 6} /> : <Pop d={volta} from={0.8}><Giga size={330} cor="#fff" style={{ marginTop: 130 }}>100%</Giga></Pop>}
      </Meio>
      <Meio top={1200}>
        <Slot itens={[
          [como, <Sub size={70} cor="#fff">entra hoje</Sub>],
          [at("começa a assistir as aulas"), <Sub size={70} cor="#fff">assiste as aulas</Sub>],
          [at("conhece os treinos concentrados"), <Sub size={70} cor="#fff">conhece os treinos</Sub>],
          [at("acessa o aplicativo"), <Sub size={70} cor="#fff">abre o app</Sub>],
          [at("começa os seus treinos"), <Sub size={70} cor="#fff">começa a treinar</Sub>],
          [se, <Sub size={66} cor="#fff">não é pra você</Sub>],
          [at("que você não gostou do nosso jeito"), <Sub size={66} cor="#fff">não gostou do nosso jeito de ensinar</Sub>],
          [at("que você não acredita que isso vai"), <Sub size={66} cor="#fff">não acredita que funciona</Sub>],
          [at("ou que você preferia gastar"), <Sub size={66} cor="#fff">preferia comprar <B>pizza</B></Sub>],
          [volta, <Sub size={70} cor="#fff">do seu dinheiro de volta</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};
export const SemPergunta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const hm = at("Você simplesmente entra na própria Kiwify");
  const um = at("com um único clique");
  const f = useCurrentFrame();
  return (
    <Tela fundo={FUNDO}>
      <Meio top={330} style={{ gap: 36 }}>
        {[["Sem pergunta.", at("Sem pergunta")], ["Sem formulário.", at("sem formulário")], ["Sem explicar nada.", at("sem precisar explicar")]].map(([tx, d]) => <Pop key={tx as string} d={d as number} from={0.9}><Giga size={116} style={{ lineHeight: 1 }}>{tx}</Giga></Pop>)}
      </Meio>
      <Meio top={1060} style={{ gap: 30 }}>
        <Reveal d={hm}><Rotulo cor={CINZA} size={36}>na própria Kiwify</Rotulo></Reveal>
        <Reveal d={hm}><div style={{ width: 860, textAlign: "center", fontFamily: FONTE.tit, fontWeight: 700, fontSize: 66, color: "var(--tx)", border: `3px solid ${f >= um ? VERM : "var(--tr)"}`, background: f >= um ? VERM : "transparent", borderRadius: 30, padding: "40px 0" }}>Pedir reembolso</div></Reveal>
        <Reveal d={um}><Sub size={64}>com <B cor={VERM}>um único clique</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// garantía 2: 90 días de aplicación
export const G90: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="garantia número dois" rotCor="#fff" top={150}>
        <Slot itens={[[0, <TK t="A gente não vai *parar por aqui*" d={0} size={104} acento="#fff" />], [at("que deixa o seu risco simplesmente em zero"), <Titulo size={110}>Risco: <span style={{ color: "var(--tx)" }}>cero</span></Titulo>], [at("Então agora eu quero te mostrar a garantia"), <Titulo size={116}>Estendida</Titulo>], [at("Pra quem quer realmente entrar"), <Titulo size={104}>Pra quem <span style={{ color: "var(--tx)" }}>aplica</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}><Selo n={90} rot="DIAS" d={at("garantia estendida de 90 dias") - 8} size={640} /></Meio>
      <Meio top={1250}>
        <Slot itens={[
          [at("e mostra o quanto a gente está comprometido"), <Sub size={66} cor="#fff">comprometidos com <B>o seu sucesso</B></Sub>],
          [at("pra aplicação real"), <Sub size={66} cor="#fff">pra <B>aplicação real</B> do sistema</Sub>],
          [at("a gente vai além com você"), <Sub size={70} cor="#fff">a gente vai <B>além</B> com você</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};
export const G90cond: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const mesmo = at("e mesmo assim em até 90 dias");
  const dev = at("é só você chamar a gente");
  if (f >= dev) return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={480} style={{ gap: 40 }}>
        <Rotulo cor="#fff" size={38}>é só você chamar a gente</Rotulo>
        <Giga size={140} cor="#fff" style={{ lineHeight: 1.02 }}>A gente devolve<br />todo o seu<br />investimento</Giga>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot={f >= mesmo ? "se em até 90 dias você não sentir" : "a sua parte"} top={150}>
        <Slot itens={[[0, <TK t="Se você *fizer o treino*" d={0} size={108} />], [mesmo, <Titulo size={112}>…e mesmo assim <span style={{ color: VERM }}>4 resultados</span></Titulo>]]} />
      </Cabeca>
      <Meio top={560} style={{ gap: 24 }}>
        {f < mesmo ? (
          <>
            <Item d={at("Se você seguir os treinos concentrados")} size={60}>Segue os treinos concentrados</Item>
            <Item d={at("colocar em prática o passo a passo")} size={60}>Aplica o passo a passo</Item>
            <Item d={at("e treinar de verdade o seu ouvido")} size={60}>Treina ouvido e fala com constância</Item>
          </>
        ) : (
          <>
            <Item d={at("que a sua percepção de ouvido melhorou")} size={58}>O seu ouvido melhorou <B cor={VERM}>absurdamente</B></Item>
            <Item d={at("que você começou a entender episódios")} size={58}>Episódios <B cor={VERM}>sem legenda</B></Item>
            <Item d={at("que você já consegue entender os seus primeiros discursos")} size={58}>Os seus primeiros <B cor={VERM}>discursos completos</B></Item>
            <Item d={at("e que até a sua fala")} size={58}>A sua fala fluindo <B cor={VERM}>natural</B></Item>
          </>
        )}
      </Meio>
    </Tela>
  );
};
export const Risco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="porque não faz sentido continuar" top={150}><TK t="numa coisa que *não te entrega*" d={0} size={104} /></Cabeca>
      <Meio top={640} style={{ gap: 44 }}>
        <Pop d={at("ou você destrava e sente")} from={0.9}><Painel w={940} pad={56} style={{ border: `3px solid ${VERM}` }}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 100, letterSpacing: -4, lineHeight: 1.04, color: "var(--tx)", textAlign: "center" }}>Ou você<br /><span style={{ color: VERM }}>destrava</span></div></Painel></Pop>
        <Pop d={at("ou a gente assume o risco")} from={0.9}><Painel w={940} pad={56}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 100, letterSpacing: -4, lineHeight: 1.04, color: "var(--tx)", textAlign: "center" }}>ou <span style={{ color: VERM }}>a gente</span> assume<br />o risco</div></Painel></Pop>
      </Meio>
    </Tela>
  );
};
export const Recap: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const melhor = at("E o melhor: você já pode começar");
  if (f >= melhor) return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={430} style={{ gap: 20 }}>
        <Rotulo cor="#fff" size={38}>e já pode começar agora</Rotulo>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}><div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 96, letterSpacing: -3, color: "#fff" }}>12x de</div><div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 14, whiteSpace: "nowrap" }}><span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 110, color: "#fff", marginTop: 40 }}>R$</span><Giga size={300} cor="#fff" style={{ lineHeight: 1 }}>{PRECO_TXT}</Giga></div></div>
        <Reveal d={at("com um valor ridículo")}><Sub size={66} cor="#fff" style={{ maxWidth: 900 }}>ridículo, perto do que <B>esse método vale</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="então tá aí" rotCor="#fff" top={150}><TK t="Duas garantias" d={0} size={130} acento="#fff" /></Cabeca>
      <div style={{ position: "absolute", left: 50, top: 560, display: "flex", gap: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}><Selo n={7} rot="DIAS" d={at("garantia total de 7 dias")} size={470} /><Reveal d={at("pra você entrar sem medo nenhum")}><Sub size={52} cor="#fff" style={{ maxWidth: 460 }}>pra entrar <B>sem medo</B></Sub></Reveal></div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}><Selo n={90} rot="DIAS" d={at("e uma garantia estendida de 90")} size={470} /><Reveal d={at("pra você aplicar e sentir")}><Sub size={52} cor="#fff" style={{ maxWidth: 460 }}>para <B>aplicar</B> e sentir o resultado</Sub></Reveal></div>
      </div>
    </Tela>
  );
};

// cuando yo cambié el enfoque a ENTRENAR, todo cambió
export const ViraChave: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const vira = at("tudo mudou pra mim");
  const on = useLin(vira, 8);
  return (
    <Tela fundo={f >= vira + 4 ? FUNDO_QUENTE : FUNDO}>
      <Cabeca rot="quando eu mesma mudei o foco pra" rotCor={f >= vira + 4 ? "#fff" : CINZA} top={150}>
        <Slot itens={[[0, <TK t="Treinar" d={0} size={170} acento="#fff" />], [vira, <Titulo size={116}>Tudo mudou</Titulo>], [at("E hoje você tem a chance"), <Titulo size={112}>Agora é <span style={{ color: "var(--tx)" }}>a sua vez</span></Titulo>]]} />
      </Cabeca>
      <Meio top={600} style={{ gap: 60 }}>
        <Slot itens={[[at("treinar o ouvido"), <Chip size={78}>o ouvido</Chip>], [at("treinar a fala"), <Chip size={78}>a fala</Chip>], [at("treinar o essencial do inglês"), <Chip size={78}>o essencial</Chip>], [vira, <span />]]} />
        <Chave on={on} w={620} corOn="#fff" />
        <Reveal d={at("de virar essa chave também")}><Sub size={70} cor="#fff">virar essa <B>chave</B> também</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// la decisión: un año más dando vueltas, o entrenar de la manera correcta hoy
export const Decisao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const ou = at("Ou você pode entrar pra Fluency Route");
  const ang = (f / 46) * Math.PI * 2;
  if (f >= ou) return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={400} style={{ gap: 40 }}>
        <Rotulo cor="#fff" size={38}>ou entra pra Fluency Route</Rotulo>
        <Giga size={140} cor="#fff" style={{ lineHeight: 1 }}>Treinar inglês<br />do jeito<br />certo</Giga>
        <Pop d={at("do jeito certo") + 16} from={0.8}><Chip size={110} cor="#1A0F3D" fundo="#fff" borda="#fff">hoje</Chip></Pop>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="agora" top={150}><TK t="A decisão *é sua*" d={0} size={124} /></Cabeca>
      <Meio top={560}>
        <div style={{ position: "relative", width: 560, height: 560 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "14px solid var(--tr)" }} />
          <div style={{ position: "absolute", left: 280 + Math.cos(ang) * 273 - 34, top: 280 + Math.sin(ang) * 273 - 34, width: 68, height: 68, borderRadius: "50%", background: CINZA }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 44, letterSpacing: 4, color: CINZA, textAlign: "center" }}>RODANDO<br />EM CÍRCULO</div>
        </div>
      </Meio>
      <Meio top={1220}>
        <Slot itens={[
          [at("Você pode sair desse vídeo"), <Sub size={66} cor={CINZA}>seguir como está</Sub>],
          [at("pegando mais uma dica solta"), <Sub size={66} cor={CINZA}>otro <B>dica solta</B></Sub>],
          [at("fazendo mais um curso"), <Sub size={66} cor={CINZA}>un <B>curso</B> mais</Sub>],
          [at("ou comprando mais uma apostila"), <Sub size={66} cor={CINZA}>un <B>libro</B> mais</Sub>],
          [at("e ficando mais um ano"), <Sub size={72} cor="#fff">un <B cor={VERM}>ano</B> mais rodando em círculo</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// todo está listo: el app esperando + botón; después de la despedida (AVATAR), el cierre
export const Pronto: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const fimD = at("É isso aí.");
  if (f >= fimD) return (
    <Tela fundo={FUNDO}>
      <Meio top={380} style={{ gap: 54 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}><Img src={staticFile("img/logo.png")} style={{ width: 300, objectFit: "contain" }} /><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 72, letterSpacing: -2, color: "var(--tx)" }}>Fluency Route</div></div>
        <Giga size={160} style={{ lineHeight: 1 }}>Te vejo <span style={{ color: VERM }}>lá dentro</span></Giga>
        <Botao />
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="Fluency Route" top={120}>
        <Slot itens={[[0, <TK t="Está tudo *pronto*" d={0} size={112} />], [at("Está tudo te esperando"), <Titulo size={112}>Está te <span style={{ color: VERM }}>esperando</span></Titulo>], [at("Só falta você clicar"), <Titulo size={104}>Clica no <span style={{ color: VERM }}>botão</span> aqui embaixo</Titulo>], [at("E aí sim, a próxima história"), <Titulo size={100}>A próxima história pode ser <span style={{ color: VERM }}>a sua</span></Titulo>]]} />
      </Cabeca>
      <Meio top={450}><Celular w={540} seco><AppSeries d={0} /></Celular></Meio>
      <Meio top={1480}><Reveal d={at("Só falta você clicar")}><Botao w={860} seta={false} /></Reveal></Meio>
    </Tela>
  );
};
