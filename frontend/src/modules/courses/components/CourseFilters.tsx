import { RotateCcw, Search } from "lucide-react";
import { useEffect, useState } from "react";

import { useGetCategoriesQuery } from "@/modules/categories/categoriesApi";
import { Button } from "@/shared/components/ui/button";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Separator } from "@/shared/components/ui/separator";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LEVEL_INFO, LEVELS } from "@/shared/constants/levels";
import type { CourseSort } from "../types";

export type FilterValues = {
  search: string;
  levels: string[];
  categories: string[];
  sort: CourseSort;
};

type CourseFiltersProps = {
  values: FilterValues;
  onChange: (values: Partial<FilterValues>) => void;
  onReset: () => void;
};

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

export function CourseFilters({ values, onChange, onReset }: CourseFiltersProps) {
  const { data: categories, isLoading } = useGetCategoriesQuery();
  const [search, setSearch] = useState(values.search);

  // Axtarış: istifadəçi yazmağı dayandırdıqdan 400ms sonra tətbiq olunur
  useEffect(() => {
    if (search === values.search) return;
    const t = setTimeout(() => onChange({ search }), 400);
    return () => clearTimeout(t);
  }, [search, values.search, onChange]);

  useEffect(() => setSearch(values.search), [values.search]);

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="course-search">Axtarış</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="course-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Kurs adı..."
            className="pl-8"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Sıralama</Label>
        <Select value={values.sort} onValueChange={(v) => onChange({ sort: v as CourseSort })}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Ən yenilər</SelectItem>
            <SelectItem value="popular">Ən populyar</SelectItem>
            <SelectItem value="title">Ada görə (A–Z)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <fieldset className="space-y-3">
        <legend className="mb-3 text-sm font-semibold">Səviyyə</legend>
        {LEVELS.map((level) => (
          <label key={level} className="flex cursor-pointer items-center gap-2.5 text-sm">
            <Checkbox
              checked={values.levels.includes(level)}
              onCheckedChange={() => onChange({ levels: toggle(values.levels, level) })}
            />
            <span className="font-medium">{level}</span>
            <span className="text-muted-foreground">{LEVEL_INFO[level].name}</span>
          </label>
        ))}
      </fieldset>

      <Separator />

      <fieldset className="space-y-3">
        <legend className="mb-3 text-sm font-semibold">Mövzu</legend>
        {isLoading &&
          Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-5 w-full" />)}
        {categories?.map((category) => (
          <label key={category._id} className="flex cursor-pointer items-center gap-2.5 text-sm">
            <Checkbox
              checked={values.categories.includes(category._id)}
              onCheckedChange={() =>
                onChange({ categories: toggle(values.categories, category._id) })
              }
            />
            <span aria-hidden>{category.icon}</span>
            <span className="flex-1">{category.name}</span>
            <span className="text-xs text-muted-foreground">{category.coursesCount}</span>
          </label>
        ))}
      </fieldset>

      <Button variant="outline" className="w-full" onClick={onReset}>
        <RotateCcw /> Filterləri sıfırla
      </Button>
    </div>
  );
}
