import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { WorkflowWorkbench } from "@/components/workflow/workflow-workbench";

describe("WorkflowWorkbench", () => {
  it("switches between workflow stages and displays the corresponding skill path", async () => {
    const user = userEvent.setup();
    render(<WorkflowWorkbench databaseConfigured={false} />);

    expect(screen.getByText(".agents/skills/01-spec-clarify/SKILL.md")).toBeInTheDocument();

    const reviewStageTab = screen.getByRole("tab", { name: /STAGE 05/i });
    await user.click(reviewStageTab);

    expect(screen.getByText(".agents/skills/05-adversarial-review/SKILL.md")).toBeInTheDocument();
  });

  it("supports switching across Ready, Loading, Empty, and Error reference states", async () => {
    const user = userEvent.setup();
    render(<WorkflowWorkbench databaseConfigured={true} />);

    expect(screen.getByText(/DB: configured/i)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /^Loading$/i }));
    expect(
      screen.getByRole("status", { name: /Loading vertical slice status/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /^Empty$/i }));
    expect(screen.getByText("No feature spec has been initialized")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /^Error$/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Reload/i }));
    expect(screen.getByText("Vertical slice status (sample data)")).toBeInTheDocument();
  });
});
