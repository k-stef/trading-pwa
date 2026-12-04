import React from "react";
import {render, screen} from "@testing-library/react";
import {MemoryRouter, Route, Routes} from "react-router-dom";
import ToolPage from "./ToolPage";
import Overview from "../Overview";
import {tools} from "./toolRegistry";

const renderAt = (path: string) =>
    render(
        <MemoryRouter initialEntries={[path]}>
            <Routes>
                <Route path="/" element={<Overview/>}/>
                <Route path="/tool/:toolId" element={<ToolPage/>}/>
            </Routes>
        </MemoryRouter>
    );

describe("tool registry", () => {
    it("has unique slugs and legacy ids", () => {
        expect(new Set(tools.map((t) => t.slug)).size).toBe(tools.length);
        expect(new Set(tools.map((t) => t.legacyId)).size).toBe(tools.length);
    });
});

describe("ToolPage", () => {
    it.each(tools)("opens $name via its slug", (tool) => {
        renderAt(`/tool/${tool.slug}`);
        expect(screen.getByRole("heading", {name: tool.name})).toBeInTheDocument();
    });

    it.each(tools)("redirects the old numeric URL for $name to the slug page", (tool) => {
        renderAt(`/tool/${tool.legacyId}`);
        expect(screen.getByRole("heading", {name: tool.name})).toBeInTheDocument();
    });

    it("shows a message for an unknown tool", () => {
        renderAt("/tool/does-not-exist");
        expect(screen.getByRole("heading", {name: "Unknown Tool"})).toBeInTheDocument();
        expect(screen.getByText("Tool not found")).toBeInTheDocument();
    });
});

describe("Overview", () => {
    it("shows one tile per registered tool", () => {
        renderAt("/");
        tools.forEach((tool) => {
            expect(screen.getByText(tool.name)).toBeInTheDocument();
        });
    });
});
