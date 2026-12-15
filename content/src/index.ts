/**
 * Curated pilot corpus for East-West Commons.
 *
 * Content licence: CC BY 4.0. See ../README.md and the repository's LICENSES.md.
 * Every record is a sourced draft at review level 1; specialist review is pending.
 */
import type {
  BenchmarkCase,
  ConceptRecord,
  Contribution,
  HumanQuestion,
  LearningPath,
} from "@ewc/content-schema";

import ren from "../concepts/concept-ren.json";
import li from "../concepts/concept-li.json";
import junzi from "../concepts/concept-junzi.json";
import shu from "../concepts/concept-shu.json";
import dao from "../concepts/concept-dao.json";
import wuwei from "../concepts/concept-wuwei.json";
import ziran from "../concepts/concept-ziran.json";
import youWu from "../concepts/concept-you-wu.json";
import yuanqi from "../concepts/concept-yuanqi.json";
import kong from "../concepts/concept-kong.json";
import wuwo from "../concepts/concept-wuwo.json";
import cibei from "../concepts/concept-cibei.json";

import pathConfucian from "../paths/path-confucian-foundations.json";
import pathDaoist from "../paths/path-daoist-noncoercion.json";
import pathBuddhist from "../paths/path-buddhist-empty.json";

import questionNotEnough from "../questions/not-enough.json";
import questionRetaliation from "../questions/when-someone-hurts-me.json";
import questionGoodLife from "../questions/a-good-life.json";

import dialogueSeedData from "../dialogue/seeds.json";
import benchmarkData from "../benchmark/cases.json";

export const concepts = [
  ren,
  li,
  junzi,
  shu,
  dao,
  wuwei,
  ziran,
  youWu,
  yuanqi,
  kong,
  wuwo,
  cibei,
] as unknown as ConceptRecord[];

export const learningPaths = [
  pathConfucian,
  pathDaoist,
  pathBuddhist,
] as unknown as LearningPath[];

export const humanQuestions = [
  questionNotEnough,
  questionRetaliation,
  questionGoodLife,
] as unknown as HumanQuestion[];

export const dialogueSeeds = dialogueSeedData as unknown as Contribution[];

export const benchmark = benchmarkData as unknown as BenchmarkCase[];

export const CORPUS_VERSION = "0.2.0";
export const CORPUS_UPDATED = "2026-12-15";

export function getConcept(id: string): ConceptRecord | undefined {
  return concepts.find((concept) => concept.id === id);
}

export function getPath(id: string): LearningPath | undefined {
  return learningPaths.find((path) => path.id === id);
}

export function getHumanQuestion(slug: string): HumanQuestion | undefined {
  return humanQuestions.find((question) => question.slug === slug);
}

export function getConceptsByTradition(tradition: string): ConceptRecord[] {
  return concepts.filter((concept) => concept.tradition.id === tradition);
}
