import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Award, Download, Printer } from "lucide-react";
import {
  issueCertificateRecord,
  renderCertificateToCanvas,
  type IssuedCertificate,
} from "@/lib/certificateGenerator";
import { toast } from "sonner";

interface CertificateModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultStudentName: string;
  courseId: string;
  courseTitle: string;
  courseTier: "free" | "premium";
  instructor: string;
}

export function CertificateModal({
  open,
  onOpenChange,
  defaultStudentName,
  courseId,
  courseTitle,
  courseTier,
  instructor,
}: CertificateModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [studentName, setStudentName] = useState(
    defaultStudentName || "Student"
  );
  const [certificate, setCertificate] = useState<IssuedCertificate | null>(
    null
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (defaultStudentName) {
      setStudentName(defaultStudentName);
    }
  }, [defaultStudentName]);

  useEffect(() => {
    if (!open) return;
    const record = issueCertificateRecord({
      studentName,
      courseId,
      courseTitle,
      courseTier,
      instructor,
    });
    setCertificate(record);
  }, [open, studentName, courseId, courseTitle, courseTier, instructor]);

  useEffect(() => {
    if (!open || !certificate || !canvasRef.current) return;
    let active = true;
    setReady(false);
    renderCertificateToCanvas(canvasRef.current, certificate).then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, [open, certificate]);

  const handleDownloadPng = () => {
    if (!canvasRef.current || !certificate) return;
    const url = canvasRef.current.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `${courseTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}-certificate.png`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Certificate downloaded! Click Back to return to your course.");
  };

  const handlePrint = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL("image/png");
    const win = window.open("", "_blank");
    if (!win) {
      toast.error("Please allow pop-ups to print your certificate.");
      return;
    }
    win.document.write(
      `<!doctype html><html><head><title>${courseTitle} Certificate</title><style>body{margin:0;background:#000;color:#fff;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:16px;box-sizing:border-box;}img{max-width:100%;height:auto;border-radius:12px;} .bar{margin-bottom:16px;display:flex;gap:12px;} button{padding:10px 18px;border-radius:999px;border:none;cursor:pointer;font-weight:600;} .print{background:#2997ff;color:#fff;} .close{background:#1e293b;color:#fff;} @media print{.bar{display:none;}}</style></head><body><div class="bar"><button class="print" onclick="window.print()">Print / Save PDF</button><button class="close" onclick="window.close()">Back / Close</button></div><img src="${dataUrl}" /></body></html>`
    );
    win.document.close();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:w-full max-w-4xl max-h-[92vh] overflow-y-auto p-4 sm:p-6 bg-[#0b1120] border-white/[0.12] rounded-2xl">
        <div className="flex items-center justify-between gap-3 pb-2 border-b border-white/[0.08]">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="text-[#86868b] hover:text-white -ml-2 rounded-full"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Back to Course
          </Button>
          {certificate && (
            <span className="text-[11px] font-mono text-accent truncate">
              {certificate.certificateId}
            </span>
          )}
        </div>

        <DialogHeader className="text-left">
          <DialogTitle className="flex items-center gap-2 text-xl sm:text-2xl font-display font-bold text-white">
            <Award className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0" />
            Course Completion Certificate
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-[#86868b]">
            Customize your name below and download or print your verified certificate.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-6">
              <label className="block text-xs font-medium text-[#86868b] mb-1.5">
                Name Printed on Certificate
              </label>
              <Input
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your full name"
                className="bg-black/70 border-white/[0.12] text-white"
              />
            </div>
            <div className="sm:col-span-3">
              <Button
                type="button"
                onClick={handleDownloadPng}
                disabled={!ready}
                className="w-full bg-accent text-white hover:bg-accent/90 rounded-full font-medium"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PNG
              </Button>
            </div>
            <div className="sm:col-span-3 flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrint}
                disabled={!ready}
                className="flex-1 rounded-full border-white/15 hover:border-accent"
              >
                <Printer className="w-4 h-4 mr-1.5 text-accent" />
                Print
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => onOpenChange(false)}
                className="sm:hidden rounded-full"
              >
                Done
              </Button>
            </div>
          </div>

          <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-white/[0.1] bg-black p-1.5 sm:p-2">
            <canvas
              ref={canvasRef}
              className="w-full h-auto rounded-lg sm:rounded-xl block"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
