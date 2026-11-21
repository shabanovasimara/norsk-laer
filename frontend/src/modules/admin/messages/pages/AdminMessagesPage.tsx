import { Mail, MailOpen, Reply, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import {
  useDeleteMessageMutation,
  useGetMessagesQuery,
  useMarkMessageMutation,
  type ContactMessage,
  type MessageStatus,
} from "@/modules/contact/contactApi";
import { getErrorMessage } from "@/shared/api/errors";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { formatDate } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";

export function AdminMessagesPage() {
  const [status, setStatus] = useState<MessageStatus>("all");
  const { data: messages, isLoading } = useGetMessagesQuery(status);
  const [markMessage] = useMarkMessageMutation();
  const [deleteMessage] = useDeleteMessageMutation();
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const open = (msg: ContactMessage) => {
    setSelected(msg);
    if (!msg.isRead) markMessage({ id: msg._id, isRead: true });
  };

  const onDelete = async (id: string) => {
    try {
      await deleteMessage(id).unwrap();
      toast.success("Mesaj silindi");
      setSelected(null);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader title="Mesajlar" description="Əlaqə formundan gələn mesajlar" />

      <Tabs value={status} onValueChange={(v) => setStatus(v as MessageStatus)} className="mb-4">
        <TabsList>
          <TabsTrigger value="all">Hamısı</TabsTrigger>
          <TabsTrigger value="unread">Oxunmamış</TabsTrigger>
          <TabsTrigger value="read">Oxunmuş</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card className="py-0">
        <CardContent className="divide-y px-0">
          {isLoading &&
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="p-4">
                <Skeleton className="h-12 w-full" />
              </div>
            ))}
          {messages?.length === 0 && (
            <p className="p-10 text-center text-muted-foreground">Mesaj yoxdur</p>
          )}
          {messages?.map((msg) => (
            <button
              key={msg._id}
              type="button"
              onClick={() => open(msg)}
              className={cn(
                "flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/60",
                !msg.isRead && "bg-accent/40",
              )}
            >
              <span className={cn("mt-0.5", msg.isRead ? "text-muted-foreground" : "text-brand")}>
                {msg.isRead ? <MailOpen className="size-5" /> : <Mail className="size-5" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className={cn("truncate", !msg.isRead && "font-semibold")}>
                    {msg.name} <span className="text-sm font-normal text-muted-foreground">· {msg.email}</span>
                  </span>
                  <span className="text-xs text-muted-foreground">{formatDate(msg.createdAt)}</span>
                </span>
                <span className={cn("block truncate text-sm", !msg.isRead && "font-medium")}>{msg.subject}</span>
                <span className="block truncate text-sm text-muted-foreground">{msg.message}</span>
              </span>
            </button>
          ))}
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.subject}</DialogTitle>
                <DialogDescription>
                  {selected.name} · {selected.email} · {formatDate(selected.createdAt)}
                </DialogDescription>
              </DialogHeader>
              <p className="rounded-lg bg-secondary p-4 text-sm whitespace-pre-wrap">{selected.message}</p>
              <DialogFooter className="gap-2 sm:justify-between">
                <ConfirmDialog
                  title="Mesajı silmək?"
                  onConfirm={() => onDelete(selected._id)}
                  trigger={
                    <Button variant="destructive">
                      <Trash2 /> Sil
                    </Button>
                  }
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      markMessage({ id: selected._id, isRead: false });
                      setSelected(null);
                    }}
                  >
                    Oxunmamış et
                  </Button>
                  <Button asChild>
                    <a href={`mailto:${selected.email}?subject=${encodeURIComponent("Re: " + selected.subject)}`}>
                      <Reply /> Cavab yaz
                    </a>
                  </Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
