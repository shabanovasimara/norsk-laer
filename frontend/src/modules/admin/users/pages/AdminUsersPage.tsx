import { Search, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { useDeleteUserMutation, useGetUsersQuery, useUpdateUserMutation } from "@/modules/admin/adminApi";
import { useAuth } from "@/modules/auth/useAuth";
import type { Role } from "@/modules/auth/types";
import { initials } from "@/shared/lib/initials";
import { getErrorMessage } from "@/shared/api/errors";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { PageHeader } from "@/shared/components/PageHeader";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Switch } from "@/shared/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { useDebouncedValue } from "@/shared/hooks/useDebouncedValue";
import { formatDate } from "@/shared/lib/format";

export function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<Role | "all">("all");
  const debounced = useDebouncedValue(search, 350);
  const { data: users, isLoading } = useGetUsersQuery({
    search: debounced,
    role: role === "all" ? "" : role,
  });
  const [updateUser] = useUpdateUserMutation();
  const [deleteUser] = useDeleteUserMutation();
  const { user: me } = useAuth();

  const run = async (promise: Promise<unknown>, success: string) => {
    try {
      await promise;
      toast.success(success);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader title="İstifadəçilər" description="Qeydiyyatlı istifadəçiləri idarə edin: rol, bloklama, silmə" />

      <Card>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative min-w-60 flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Ad və ya e-poçt..." className="pl-8" />
            </div>
            <Select value={role} onValueChange={(v) => setRole(v as Role | "all")}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Bütün rollar</SelectItem>
                <SelectItem value="user">İstifadəçi</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>İstifadəçi</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Kurs</TableHead>
                <TableHead>Qeydiyyat</TableHead>
                <TableHead>Aktiv</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading &&
                Array.from({ length: 4 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={6}>
                      <Skeleton className="h-8 w-full" />
                    </TableCell>
                  </TableRow>
                ))}
              {users?.map((user) => {
                const isMe = user._id === me?._id;
                return (
                  <TableRow key={user._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-accent text-brand">{initials(user.fullName)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">
                            {user.fullName} {isMe && <Badge variant="secondary">Siz</Badge>}
                          </p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={user.role}
                        disabled={isMe}
                        onValueChange={(v) => run(updateUser({ id: user._id, role: v as Role }).unwrap(), "Rol yeniləndi")}
                      >
                        <SelectTrigger size="sm" className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="user">İstifadəçi</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>{user.enrollments.length}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(user.createdAt)}</TableCell>
                    <TableCell>
                      <Switch
                        checked={!user.isBlocked}
                        disabled={isMe}
                        aria-label={user.isBlocked ? "Blokdan çıxar" : "Blokla"}
                        onCheckedChange={(active) =>
                          run(
                            updateUser({ id: user._id, isBlocked: !active }).unwrap(),
                            active ? "İstifadəçi aktivləşdirildi" : "İstifadəçi bloklandı",
                          )
                        }
                      />
                    </TableCell>
                    <TableCell>
                      {!isMe && (
                        <ConfirmDialog
                          title="İstifadəçini silmək?"
                          description={`${user.fullName} hesabı birdəfəlik silinəcək.`}
                          onConfirm={() => run(deleteUser(user._id).unwrap(), "İstifadəçi silindi")}
                          trigger={
                            <Button variant="ghost" size="icon-sm" aria-label="Sil">
                              <Trash2 className="text-destructive" />
                            </Button>
                          }
                        />
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
              {users?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                    İstifadəçi tapılmadı
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
