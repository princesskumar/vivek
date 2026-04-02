import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrescriptionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Smart Prescription</h2>
        <Badge variant="secondary">Coming Soon</Badge>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Module Overview</CardTitle>
          <CardDescription>
            This module is currently under development. Full functionality will be available in the upcoming release.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            The Smart Prescription module will provide comprehensive tools for managing
            all aspects of this clinical function within the MedAxis platform.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
