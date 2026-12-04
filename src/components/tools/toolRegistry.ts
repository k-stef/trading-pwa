import type {ComponentType} from "react";
import ReturnCalc from "./return-calc/ReturnCalc";
import RiskManager from "./risk-manager/RiskManager";
import AverageCostCalc from "./target-return-calc/TargetReturnCalc";

/**
 * Single list of all tools. Overview tiles, routes and page titles are derived from it.
 * To add a tool: add one entry here.
 */
export type ToolDefinition = {
    /** URL part: /tool/<slug> */
    slug: string;
    /** Old numeric URL (/tool/1..3). Only used to redirect old links. */
    legacyId: number;
    name: string;
    component: ComponentType;
};

export const tools: ToolDefinition[] = [
    {slug: "return-calc", legacyId: 1, name: "Return Calculator", component: ReturnCalc},
    {slug: "risk-manager", legacyId: 2, name: "Risk Manager", component: RiskManager},
    {slug: "average-cost-calc", legacyId: 3, name: "Average Cost Calculator", component: AverageCostCalc},
];

export const findToolBySlug = (slug: string | undefined): ToolDefinition | undefined =>
    tools.find((tool) => tool.slug === slug);

export const findToolByLegacyId = (id: string | undefined): ToolDefinition | undefined =>
    tools.find((tool) => String(tool.legacyId) === id);
