import { BookOpen, GraduationCap, Mail, Users, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { useGetStatsQuery } from "@/modules/admin/adminApi";
import { LevelBadge } from "@/shared/components/LevelBadge";
import { PageHeader } from "@/shared/components/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui/chart";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { formatMonth, formatNumber } from "@/shared/lib/format";
import { imageUrl } from "@/shared/lib/image";

const levelChart = {
  courses: { label: "Kurs sayı", color: "var(--chart-1)" },
  students: { label: "Tələbə sayı", color: "var(--chart-3)" },
} satisfies ChartConfig;

const regChart = {
  users: { label: "Yeni istifadəçi", color: "var(--chart-1)" },
} satisfies ChartConfig;

function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  to,
}: {
  label: string;
  value?: number;
  icon: LucideIcon;
  hint: string;
  to: string;
}) {
  return (
    <Link to={to}>
      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-brand">
            <Icon className="size-6" strokeWidth={1.75} />
          </span>
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold">{formatNumber(value)}</p>
            <p className="text-xs text-muted-foreground">{hint}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function DashboardPage() {
  const { data, isLoading } = useGetStatsQuery(undefined, { refetchOnMountOrArgChange: true });

  return (
    <>
      <PageHeader title="Dashboard" description="Platformanın ümumi statistikası" />

      {isLoading || !data ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="İstifadəçilər" value={data.totals.users} icon={Users} hint="Qeydiyyatlı istifadəçi" to="/admin/users" />
            <StatCard label="Kurslar" value={data.totals.courses} icon={BookOpen} hint={`${data.totals.categories} kateqoriyada`} to="/admin/courses" />
            <StatCard label="Kursa yazılmalar" value={data.totals.enrollments} icon={GraduationCap} hint="Ümumi yazılma sayı" to="/admin/courses" />
            <StatCard label="Oxunmamış mesajlar" value={data.totals.unreadMessages} icon={Mail} hint="Əlaqə formundan" to="/admin/messages" />
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Səviyyələr üzrə</CardTitle>
                <CardDescription>Hər səviyyədə kurs və tələbə sayı</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={levelChart} className="h-72 w-full">
                  <BarChart data={data.coursesByLevel}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="level" tickLine={false} axisLine={false} />
                    <YAxis yAxisId="left" hide />
                    <YAxis yAxisId="right" orientation="right" hide />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar yAxisId="left" dataKey="courses" fill="var(--color-courses)" radius={6} />
                    <Bar yAxisId="right" dataKey="students" fill="var(--color-students)" radius={6} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Qeydiyyatlar</CardTitle>
                <CardDescription>Son 6 ayda yeni istifadəçilər</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={regChart} className="h-72 w-full">
                  <AreaChart data={data.registrations}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickFormatter={formatMonth} />
                    <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={30} />
                    <ChartTooltip content={<ChartTooltipContent labelFormatter={(v) => formatMonth(String(v))} />} />
                    <Area
                      dataKey="users"
                      type="monotone"
                      fill="var(--color-users)"
                      fillOpacity={0.2}
                      stroke="var(--color-users)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Ən populyar kurslar</CardTitle>
              <CardDescription>Tələbə sayına görə ilk 5</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kurs</TableHead>
                    <TableHead>Səviyyə</TableHead>
                    <TableHead className="text-right">Tələbə</TableHead>
                    <TableHead className="text-right">Yadda saxlanılıb</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.topCourses.map((course) => (
                    <TableRow key={course._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img src={imageUrl(course.image)} alt="" className="h-9 w-14 rounded object-cover" />
                          <span className="font-medium">{course.title}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <LevelBadge level={course.level} />
                      </TableCell>
                      <TableCell className="text-right">{course.studentsCount}</TableCell>
                      <TableCell className="text-right">{course.savesCount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
