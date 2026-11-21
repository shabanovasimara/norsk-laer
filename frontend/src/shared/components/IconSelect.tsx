import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/components/ui/select";

const icons = [
  "📚", "👨‍👩‍👧", "🍎", "🏠", "📅", "✈️", "🌲", "💼", "📘", "👋",
  "👨‍👩‍👧‍👦", "🔢", "🎨", "🍽️", "🚆", "🌦️", "😊", "🩺", "🧩", "🏔️",
  "🎓",
];

type Props = {
  id?: string;
  value: string;
  onChange: (icon: string) => void;
  optional?: boolean;
};

export function IconSelect({ id, value, onChange, optional }: Props) {
  const options = value && !icons.includes(value) ? [value, ...icons] : icons;
  const selectedValue = optional && !value ? "none" : value;

  return (
    <Select
      value={selectedValue}
      onValueChange={(icon) => onChange(icon === "none" ? "" : icon)}
    >
      <SelectTrigger id={id} aria-label="İkon" className="w-full">
        <SelectValue placeholder="Seçin" />
      </SelectTrigger>
      <SelectContent>
        {optional && <SelectItem value="none">İkonsuz</SelectItem>}
        {options.map((icon) => (
          <SelectItem key={icon} value={icon}>{icon}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
