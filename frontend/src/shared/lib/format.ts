const MONTHS = ["Yan", "Fev", "Mar", "Apr", "May", "İyn", "İyl", "Avq", "Sen", "Okt", "Noy", "Dek"];

// Brauzerlərdə az-AZ lokal dəstəyi zəif olduğu üçün tarixi özümüz formatlayırıq: 14 Noy 2026
export const formatDate = (value: string | Date) => {
  const d = new Date(value);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

export const formatNumber = (value?: number | null) => {
  if (value == null) return "—";
  return value.toLocaleString("en-US").replace(/,/g, " ");
};

export const formatMonth = (value: string) => {
  const [, m] = value.split("-");
  return MONTHS[Number(m) - 1] ?? value;
};
