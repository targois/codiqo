import {
  Award,
  Boxes,
  Braces,
  Brain,
  Code2,
  Cpu,
  FunctionSquare,
  Layers,
  ListChecks,
  Network,
  Repeat,
  Split,
  Type,
  Variable,
  type LucideIcon,
} from "lucide-react";

// Backend `iconKey` -> visual icon. New keys fall back to a generic medal so
// missing entries don't blow up the page — just log a hint in dev.
const ICON_MAP: Record<string, LucideIcon> = {
  variables: Variable,
  loops: Repeat,
  functions: FunctionSquare,
  recursion: Network,
  oop: Boxes,
  conditions: Split,
  lists: ListChecks,
  dictionaries: Braces,
  strings: Type,
  arrays: Layers,
  code: Code2,
  brain: Brain,
  cpu: Cpu,
};

export function iconForKey(iconKey: string): LucideIcon {
  return ICON_MAP[iconKey] ?? Award;
}
