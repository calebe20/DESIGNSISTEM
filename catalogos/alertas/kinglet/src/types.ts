export type Severity = "info" | "success" | "warning" | "error";

export type CategoryId =
  | "editorial"
  | "sistema"
  | "flutuante"
  | "banner"
  | "precisao"
  | "impacto";

export interface StateCopy {
  title: string;
  body: string;
  action: string;
  secondary?: string;
  tag: string;
  emoji?: string;
  code?: string;
  link?: string;
}

export interface DesignMeta {
  id: string;
  num: string;
  name: string;
  refTag: string;
  refFull: string;
  category: CategoryId;
  categoryLabel: string;
  tags: string[];
  defaultSeverity: Severity;
  shine: string;
  avoid: string;
  anatomy: string;
  motionNote: string;
  a11yNote: string;
  states: Record<Severity, StateCopy>;
}

export interface VariationValues {
  pad?: string;
  radius?: string;
  titleSize?: string;
  extraTag?: string;
  solidHint?: boolean;
  align?: "left" | "center";
}

export interface VariationPreset {
  id: number;
  name: string;
  note: string;
  values: VariationValues;
}

export interface LiveToastItem {
  uid: number;
  severity: Severity;
  title: string;
  body: string;
  actionLabel?: string;
}
