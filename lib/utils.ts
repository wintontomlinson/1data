type ClassValue = string | number | null | undefined | false | ClassValue[];

/**
 * Minimal `clsx`-style class joiner. Kept dependency-free on purpose: the site
 * ships no runtime utilities beyond React itself.
 */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];

  for (const input of inputs) {
    if (!input) continue;
    if (Array.isArray(input)) {
      const nested = cn(...input);
      if (nested) out.push(nested);
    } else {
      out.push(String(input));
    }
  }

  return out.join(' ');
}
