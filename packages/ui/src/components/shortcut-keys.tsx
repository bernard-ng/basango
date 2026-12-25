import { useBrowserReady } from "../hooks/use-browser-ready";
import { Kbd, KbdGroup } from "./kbd";

type ShortcutKeysProps = {
  /** The keys pressed together. "mod" is Command on a Mac and Control elsewhere. */
  keys: readonly string[];
};

/** The keys of a shortcut. The server does not know the keyboard, so it leaves the place of "mod" empty. */
export function ShortcutKeys({ keys }: ShortcutKeysProps) {
  const isBrowserReady = useBrowserReady();

  return (
    <KbdGroup>
      {keys.map((key) => (
        <Kbd key={key}>{key === "mod" ? isBrowserReady && modifierKey() : key}</Kbd>
      ))}
    </KbdGroup>
  );
}

function modifierKey() {
  return /Mac|iPhone|iPad/u.test(navigator.userAgent) ? "⌘" : "Ctrl";
}
