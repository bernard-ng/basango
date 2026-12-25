import { Button } from "@basango/ui/components/button";
import { PageState } from "@basango/ui/components/page-state";
import { usePageLabel } from "@basango/ui/components/page-toolbar-slots";
import { Link } from "@tanstack/react-router";
import { CompassIcon } from "lucide-react";

export function RootNotFound() {
  usePageLabel("Page not found");

  return (
    <PageState
      description="This page does not exist or has moved."
      icon={<CompassIcon />}
      title="Page not found"
    >
      <Button nativeButton={false} render={<Link to="/dashboard" />} variant="outline">
        Back to the dashboard
      </Button>
    </PageState>
  );
}
