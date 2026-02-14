import { Card, CardContent } from "@/components/ui/card";

interface ResultItemProps {
  label: string;
  value: string;
  highlight?: boolean;
  testId?: string;
}

interface ResultCardProps {
  title: string;
  items: ResultItemProps[];
}

export function ResultCard({ title, items }: ResultCardProps) {
  return (
    <Card>
      <CardContent className="p-4 md:p-5">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">{title}</h3>
        <div className="space-y-3">
          {items.map((item, i) => (
            <div key={i} className="flex items-center justify-between gap-4 flex-wrap">
              <span className="text-sm text-muted-foreground">{item.label}</span>
              <span
                className={`text-sm font-semibold tabular-nums ${item.highlight ? "text-xl md:text-2xl" : ""}`}
                data-testid={item.testId}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
