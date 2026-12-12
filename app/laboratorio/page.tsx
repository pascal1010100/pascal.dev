import type { Metadata } from "next";
import FoldField from "./FoldField";

export const metadata: Metadata = {
  title: "Pliegue — Laboratorio Pascal.dev",
  description: "Un estudio interactivo de luz, fase y geometría.",
};

export default function LabPage() {
  return <FoldField />;
}
