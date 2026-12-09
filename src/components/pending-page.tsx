import { Link } from "@tanstack/react-router";
import { Hammer } from "lucide-react";

import { EmptyState, PageHeader } from "@/components/common";
import { Button } from "@/components/ui/button";

/** Shown on screens that are planned but not built yet. */
export function PendingPage({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHeader title={title} description={description} />
      <EmptyState
        icon={Hammer}
        title="This screen is not built yet"
        description="It is part of the planned prototype. The customer journey is ready to try in the meantime."
        action={
          <Button asChild>
            <Link to="/customer">Open the customer experience</Link>
          </Button>
        }
      />
    </div>
  );
}
