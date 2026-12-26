import type { ReactNode } from "react";
import { useState } from "react";
import type { GetProps } from "tamagui";
import { Input as TamaguiInput, XStack, YStack } from "tamagui";

import { Text } from "#mobile/ui/components/text";
import { fieldRadius } from "#mobile/ui/layout";

export type InputProps = GetProps<typeof TamaguiInput> & {
  error?: string;
  label?: string;
  trailing?: ReactNode;
};

export function Input({
  error,
  label,
  multiline,
  onBlur,
  onFocus,
  trailing,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isDisabled = props.disabled === true;

  return (
    <YStack gap={6}>
      {label ? <Text variant="label">{label}</Text> : null}
      <XStack
        alignItems="center"
        backgroundColor="$field"
        borderColor={error ? "$danger" : isFocused ? "$primary" : "$fieldBorder"}
        borderRadius={fieldRadius}
        borderWidth={1}
        minHeight={multiline ? 88 : 44}
        opacity={isDisabled ? 0.5 : 1}
        paddingHorizontal={14}
      >
        <TamaguiInput
          accessibilityLabel={props.accessibilityLabel ?? label}
          backgroundColor="transparent"
          borderWidth={0}
          clearButtonMode={multiline ? "never" : (props.clearButtonMode ?? "while-editing")}
          color="$color"
          flex={1}
          fontFamily="$body"
          fontSize={16}
          height={multiline ? undefined : 42}
          lineHeight={multiline ? 22 : undefined}
          minHeight={multiline ? 86 : 42}
          multiline={multiline}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          paddingHorizontal={0}
          paddingVertical={multiline ? 10 : 0}
          placeholderTextColor="$placeholder"
          textAlignVertical={multiline ? "top" : "center"}
          {...props}
        />
        {trailing}
      </XStack>
      {error ? (
        <Text accessibilityRole="alert" color="$danger" variant="caption">
          {error}
        </Text>
      ) : null}
    </YStack>
  );
}
