/** A number as the page's language writes it, to a tenth: 1.5, RO 1,5 */
export const tenths = (value: number, lang: string) =>
  new Intl.NumberFormat(lang === 'ro' ? 'ro-RO' : 'en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
