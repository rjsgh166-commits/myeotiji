// Keep currency amounts together in article prose without altering search metadata.
export function readable(text: string) {
  return text.replace(
    /(?:[\d,.]+억 )?(?:[\d,.]+만 )?(?:[\d,.]+천 )?(?:[\d,.]+ )?원/g,
    (amount) => amount.replaceAll(" ", "\u00a0"),
  );
}
