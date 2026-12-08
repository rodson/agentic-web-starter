import { WorkflowWorkbench } from "@/components/workflow/workflow-workbench";
import { isDatabaseConfigured } from "@/db";

export default function HomePage() {
  return <WorkflowWorkbench databaseConfigured={isDatabaseConfigured()} />;
}
