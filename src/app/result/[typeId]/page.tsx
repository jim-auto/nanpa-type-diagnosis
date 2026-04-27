import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResultPage } from "@/components/diagnosis/result-page";
import { DIAGNOSIS_TYPES } from "@/data/diagnosis-types";
import { getDiagnosisTypeById } from "@/lib/diagnosis";

export function generateStaticParams() {
  return DIAGNOSIS_TYPES.map((type) => ({
    typeId: type.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ typeId: string }>;
}): Promise<Metadata> {
  const { typeId } = await params;
  const diagnosisType = getDiagnosisTypeById(typeId);

  if (!diagnosisType) {
    return {};
  }

  return {
    title: `${diagnosisType.englishName} / ${diagnosisType.japaneseName} | ナンパタイプ診断`,
    description: diagnosisType.summary.ja,
  };
}

export default async function ResultTypePage({
  params,
}: {
  params: Promise<{ typeId: string }>;
}) {
  const { typeId } = await params;
  const diagnosisType = getDiagnosisTypeById(typeId);

  if (!diagnosisType) {
    notFound();
  }

  return <ResultPage diagnosisType={diagnosisType} />;
}
