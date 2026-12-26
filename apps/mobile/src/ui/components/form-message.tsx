import { Text } from "#mobile/ui/components/text";

type FormMessageProps = {
  children?: string;
  tone?: "danger" | "success";
};

/** What a form answers as a whole, under its fields. */
export function FormMessage({ children, tone = "danger" }: FormMessageProps) {
  if (!children) {
    return null;
  }

  return (
    <Text
      accessibilityRole="alert"
      color={tone === "danger" ? "$danger" : "$mutedColor"}
      variant="caption"
    >
      {children}
    </Text>
  );
}
