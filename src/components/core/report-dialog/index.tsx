import Button from "@/components/core/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LoadingSpinner } from "../loader/loader";

interface ReportDialogProps {
  open: boolean;
  title?: string;
  message?: string;
  isLoading?: boolean;
  onClose: () => void;
}

export function ReportDialog({
  open,
  onClose,
  title,
  message,
  isLoading = false,
}: ReportDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      {isLoading ? (
        <div className="flex justify-center items-center h-full">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{title ?? "Reporting"}</DialogTitle>
          </DialogHeader>
          <div>
            <p className="text-gray-700">
              {message ?? "Are you sure you want to delete this item?"}
            </p>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  );
}
