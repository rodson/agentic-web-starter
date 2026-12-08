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

    await user.click(screen.getByRole("tab", { name: /Loading 加载态/i }));
    expect(screen.getByRole("status", { name: /正在加载垂直切片状态/i })).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Empty 空态/i }));
    expect(screen.getByText("尚未初始化任何业务功能规约")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Error 错误态/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /重新加载/i }));
    expect(screen.getByText("垂直切片交付状态（示例数据）")).toBeInTheDocument();
  });
});
