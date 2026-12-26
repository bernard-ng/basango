import type { ReactNode } from "react";
import type { GetProps } from "tamagui";
import { YStack } from "tamagui";

import { pillRadius } from "#mobile/ui/layout";

type IconButtonProps = Omit<GetProps<typeof YStack>, "children"> & {
  accessibilityLabel: string;
  children: ReactNode;
};

export function IconButton({ accessibilityLabel, children, disabled, ...props }: IconButtonProps) {
  return (
    <YStack
      accessibilityLabel={accessibilityLabel}
      accessibilityLargeContentTitle={accessibilityLabel}
      accessibilityRole="button"
      accessibilityShowsLargeContentViewer
      accessibilityState={{ disabled: Boolean(disabled) }}
      accessible
      alignItems="center"
      borderRadius={pillRadius}
      disabled={disabled}
      height={44}
      justifyContent="center"
      opacity={disabled ? 0.4 : 1}
      pressStyle={{ backgroundColor: "$controlActive" }}
      width={44}
      {...props}
    >
      {children}
    </YStack>
  );
}
