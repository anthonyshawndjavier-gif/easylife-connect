import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DemoTag, PageHeader, Panel } from "@/components/common";
import { pageHead } from "@/lib/seo";

const BRANCHES = ["Cebu Main", "Mandaue", "Lapu-Lapu"];
const CATEGORIES = ["Product location", "Price inquiry", "Stock check", "General assistance"];

export const Route = createFileRoute("/customer-service")({
  head: () => pageHead("Customer Service", "Request assistance from store personnel."),
  component: CustomerService,
});

function CustomerService() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [category, setCategory] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !branch || !category) {
      setError("Please complete all required fields.");
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-md space-y-8">
        <PageHeader
          title="Request submitted"
          description="A store associate will assist you shortly."
          eyebrow={<DemoTag />}
        />
        <Panel>
          <p className="text-sm text-muted-foreground">
            Thank you, {name.trim()}. Your request for {category} at {branch} has been received.
          </p>
          <Button className="mt-4 w-full" onClick={() => navigate({ to: "/" })}>
            Back to home
          </Button>
        </Panel>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md space-y-8">
      <PageHeader
        title="Customer Service"
        description="Request assistance from store personnel."
        eyebrow={<DemoTag />}
      />
      <Panel>
        <form className="space-y-4" onSubmit={submit}>
          <div>
            <Label htmlFor="name">Customer name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div>
            <Label>Store branch</Label>
            <Select value={branch} onValueChange={setBranch}>
              <SelectTrigger>
                <SelectValue placeholder="Select a branch" />
              </SelectTrigger>
              <SelectContent>
                {BRANCHES.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Assistance category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="details">Additional details</Label>
            <Textarea id="details" value={details} onChange={(e) => setDetails(e.target.value)} />
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit" className="w-full">
            Submit request
          </Button>
        </form>
      </Panel>
    </div>
  );
}
