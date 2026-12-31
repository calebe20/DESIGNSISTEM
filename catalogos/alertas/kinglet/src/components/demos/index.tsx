import { Demo01, Demo02, Demo03, Demo04, Demo05 } from "./Demos01to05";
import { Demo06, Demo07, Demo08, Demo09, Demo10 } from "./Demos06to10";
import { Demo11, Demo12, Demo13, Demo14 } from "./Demos11to14";
import type { DemoProps } from "./shared";

export type { DemoProps } from "./shared";

export function AlertDemo({ meta, ...rest }: DemoProps) {
  const props = { ...rest, meta };
  switch (meta.num) {
    case "01":
      return <Demo01 {...props} />;
    case "02":
      return <Demo02 {...props} />;
    case "03":
      return <Demo03 {...props} />;
    case "04":
      return <Demo04 {...props} />;
    case "05":
      return <Demo05 {...props} />;
    case "06":
      return <Demo06 {...props} />;
    case "07":
      return <Demo07 {...props} />;
    case "08":
      return <Demo08 {...props} />;
    case "09":
      return <Demo09 {...props} />;
    case "10":
      return <Demo10 {...props} />;
    case "11":
      return <Demo11 {...props} />;
    case "12":
      return <Demo12 {...props} />;
    case "13":
      return <Demo13 {...props} />;
    default:
      return <Demo14 {...props} />;
  }
}
