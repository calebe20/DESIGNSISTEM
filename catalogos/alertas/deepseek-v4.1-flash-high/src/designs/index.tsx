import type { ComponentType, ReactNode } from "react";
import { D01, D02, D03, D04, D05 } from "./a";
import { D06, D07, D08, D09, D10 } from "./b";
import { D11, D12, D13, D14 } from "./c";

export type Category =
  | "Callout"
  | "Banner"
  | "Toast"
  | "Card"
  | "Inline"
  | "Alto impacto"
  | "Expansível";
export type Filter = "Todos" | Category;

export type Design = {
  id: string;
  num: string;
  name: string;
  ref: string;
  category: Category;
  /** Onde esse design brilha (frase curta, pode conter <b>). */
  blurb: ReactNode;
  hint: string;
  wide?: boolean;
  flush?: boolean;
  Demo: ComponentType;
};

export const CATEGORIES: Filter[] = [
  "Todos",
  "Callout",
  "Banner",
  "Toast",
  "Card",
  "Inline",
  "Alto impacto",
  "Expansível",
];

export const DESIGNS: Design[] = [
  {
    id: "d01",
    num: "01",
    name: "Margem Generosa",
    ref: "Inspirado em · Notion Callout",
    category: "Callout",
    blurb: (
      <>
        Brilha em <b>documentação e wikis</b>: o fundo suave não compete com o texto e o emoji
        entrega contexto em um relance.
      </>
    ),
    hint: "Troque o tom no controle abaixo do callout",
    Demo: D01,
  },
  {
    id: "d02",
    num: "02",
    name: "Fio de Ferro",
    ref: "Estilo · IBM Carbon / GitHub Primer",
    category: "Banner",
    blurb: (
      <>
        Brilha em <b>painéis operacionais</b>: barra de 4px, metadados em mono e ID rastreável para
        quem está de plantão.
      </>
    ),
    hint: "Dispense, reexiba e alterne a severidade",
    Demo: D02,
  },
  {
    id: "d03",
    num: "03",
    name: "Torre de Toasts",
    ref: "Inspirado em · Sonner",
    category: "Toast",
    wide: true,
    flush: true,
    blurb: (
      <>
        Brilha em <b>ações otimistas</b>: a fila empilha até três itens, pausa no hover e some
        sozinha quando ninguém está olhando.
      </>
    ),
    hint: "Dispare os três gatilhos e passe o cursor sobre um toast",
    Demo: D03,
  },
  {
    id: "d04",
    num: "04",
    name: "Faixa de Topo",
    ref: "Estilo · Material 3 Banner",
    category: "Banner",
    wide: true,
    flush: true,
    blurb: (
      <>
        Brilha em <b>novidades e manutenções</b>: ocupa a largura toda da aplicação e mantém a ação
        primária à direita, fora do caminho do conteúdo.
      </>
    ),
    hint: "Dispense o banner ou troque a severidade",
    Demo: D04,
  },
  {
    id: "d05",
    num: "05",
    name: "Vidro Flutuante",
    ref: "Inspirado em · Apple HIG / Linear",
    category: "Card",
    flush: true,
    blurb: (
      <>
        Brilha em <b>apps de desktop</b>: vidro fosco, sombra em camadas e só duas saídas claras
        para uma decisão rápida.
      </>
    ),
    hint: "Feche, reabra e decida pelos botões",
    Demo: D05,
  },
  {
    id: "d06",
    num: "06",
    name: "Sussurro Inline",
    ref: "Design autoral · validação de campo",
    category: "Inline",
    blurb: (
      <>
        Brilha em <b>formulários e modais</b>: uma linha só, colada ao campo que a originou, sem
        empurrar o layout.
      </>
    ),
    hint: "Apague, digite sem @ ou complete o e-mail",
    Demo: D06,
  },
  {
    id: "d07",
    num: "07",
    name: "Ficha Técnica",
    ref: "Design autoral · resposta a incidentes",
    category: "Expansível",
    blurb: (
      <>
        Brilha em <b>ferramentas de build e deploy</b>: resume o problema, abre o diagnóstico sob
        demanda e guarda um log copiável.
      </>
    ),
    hint: "Tente publicar de novo e abra os detalhes",
    Demo: D07,
  },
  {
    id: "d08",
    num: "08",
    name: "Cronômetro",
    ref: "Design autoral · toast de retenção",
    category: "Toast",
    blurb: (
      <>
        Brilha em <b>ofertas e reservas temporárias</b>: mostra o tempo restante com precisão e
        pausa a contagem quando o cursor chega.
      </>
    ),
    hint: "Passe o cursor para pausar ou use o botão Pausar",
    Demo: D08,
  },
  {
    id: "d09",
    num: "09",
    name: "Tijolo Bruto",
    ref: "Design autoral · neo-brutalismo",
    category: "Alto impacto",
    blurb: (
      <>
        Brilha em <b>confirmações destrutivas</b> dentro de produtos divertidos: contraste brutal e
        tipografia aos gritos para nada passar batido.
      </>
    ),
    hint: "Alterne o impacto e dispense o bloco",
    Demo: D09,
  },
  {
    id: "d10",
    num: "10",
    name: "Sinal Máximo",
    ref: "Estilo · WCAG AAA / GDS",
    category: "Alto impacto",
    blurb: (
      <>
        Brilha em <b>serviços críticos e governamentais</b>: cada severidade tem silhueta própria,
        contraste máximo e foco de 3px com área de toque generosa.
      </>
    ),
    hint: "Navegue com Tab e troque a severidade",
    Demo: D10,
  },
  {
    id: "d11",
    num: "11",
    name: "Rodapé Editorial",
    ref: "Design autoral · editorial",
    category: "Callout",
    wide: true,
    blurb: (
      <>
        Brilha em <b>produtos de conteúdo e relatórios</b>: superfície neutra, serifa e cor apenas no
        badge — o texto vem primeiro.
      </>
    ),
    hint: "Arquive uma nota ou restaure o diário",
    Demo: D11,
  },
  {
    id: "d12",
    num: "12",
    name: "Dupla Confirmação",
    ref: "Design autoral · confirmação em dois tempos",
    category: "Banner",
    wide: true,
    blurb: (
      <>
        Brilha em <b>ações irreversíveis</b>: pede confirmação, responde na hora e oferece desfazer
        no mesmo lugar.
      </>
    ),
    hint: "Confirme, ignore e desfaça",
    Demo: D12,
  },
  {
    id: "d13",
    num: "13",
    name: "Comunicado Lacrado",
    ref: "Design autoral · bilhete destacável",
    category: "Callout",
    blurb: (
      <>
        Brilha em <b>avisos de manutenção</b>: o talão vertical e o picote transformam o comunicado
        em um objeto à parte no mural.
      </>
    ),
    hint: "Destace o comunicado e cole de novo",
    Demo: D13,
  },
  {
    id: "d14",
    num: "14",
    name: "Cápsula Dinâmica",
    ref: "Design autoral · cápsula expansível",
    category: "Card",
    flush: true,
    blurb: (
      <>
        Brilha em <b>interfaces mobile</b>: nasce como pílula discreta e se abre no mesmo lugar, sem
        cobrir a tela.
      </>
    ),
    hint: "Expanda com clique ou teclado (Enter / Espaço)",
    Demo: D14,
  },
];
