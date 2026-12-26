import type { ReactNode } from "react";
import type { GetProps } from "tamagui";
import { Spinner, XStack, styled } from "tamagui";

import { Text } from "#mobile/ui/components/text";
import { pillRadius } from "#mobile/ui/layout";

/** A button is a pill, like on the dashboard: a press changes its color and moves nothing. */
const ButtonFrame = styled(XStack, {
  accessibilityRole: "button",
  alignItems: "center",
  borderColor: "transparent",
  borderRadius: pillRadius,
  borderWidth: 1,
  gap: 6,
  justifyContent: "center",
  variants: {
    size: {
      large: { minHeight: 44, paddingHorizontal: 16, paddingVertical: 6 },
      small: { minHeight: 30, paddingHorizontal: 12, paddingVertical: 4 },
    },
    variant: {
      destructive: {
        backgroundColor: "$destructive",
        pressStyle: { backgroundColor: "$destructivePress" },
      },
      ghost: {
        backgroundColor: "transparent",
        pressStyle: { backgroundColor: "$controlActive" },
      },
      primary: {
        backgroundColor: "$primary",
        pressStyle: { backgroundColor: "$primaryPress" },
      },
      secondary: {
        backgroundColor: "$control",
        borderColor: "$fieldBorder",
        pressStyle: { backgroundColor: "$controlActive" },
      },
    },
  } as const,
});

const labelColors = {
  destructive: "white",
  ghost: "$color",
  primary: "$primaryForeground",
  secondary: "$color",
} as const;

export type ButtonProps = Omit<
  GetProps<typeof ButtonFrame>,
  "children" | "disabled" | "size" | "variant"
> & {
  children: string;
  disabled?: boolean;
  icon?: ReactNode;
  isLoading?: boolean;
  size?: "large" | "small";
  variant?: keyof typeof labelColors;
};

export function Button({
  accessibilityState,
  children,
  disabled = false,
  icon,
  isLoading = false,
  size = "large",
  variant = "primary",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  const color = labelColors[variant];

  return (
    <ButtonFrame
      accessibilityLabel={children}
      accessibilityState={{ ...accessibilityState, busy: isLoading, disabled: isDisabled }}
      accessible
      disabled={isDisabled}
      hitSlop={size === "small" ? 7 : undefined}
      opacity={disabled ? 0.4 : 1}
      size={size}
      variant={variant}
      {...props}
    >
      {/* The label keeps its place while the button works, so that the button keeps its width. */}
      <XStack alignItems="center" gap={6} opacity={isLoading ? 0 : 1}>
        {icon}
        <Text color={color} fontSize={size === "large" ? 14 : 13} numberOfLines={1} variant="label">
          {children}
        </Text>
      </XStack>
      {isLoading ? <Spinner color={color} position="absolute" size="small" /> : null}
    </ButtonFrame>
  );
}
