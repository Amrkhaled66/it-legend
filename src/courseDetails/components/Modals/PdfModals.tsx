"use client";

import { Icon } from "@iconify/react";
import Modal from "@/src/shared/components/Modal";
import CloseButton from "@/src/shared/components/CloseButton";
type PdfModalProps = {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  title?: string;
};

const PdfModal = ({ isOpen, onClose, pdfUrl, title }: PdfModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex h-[80vh] w-full flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="line-clamp-1 text-base font-semibold text-gray-900 md:text-lg">
            {title || "PDF File"}
          </h2>

          <CloseButton onClose={onClose} />
        </div>

        <div className="flex-1 bg-gray-100">
          {pdfUrl ? (
            <iframe
              src={pdfUrl}
              title={title || "PDF Viewer"}
              className="h-full w-full"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-500">
              No PDF selected
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default PdfModal;
