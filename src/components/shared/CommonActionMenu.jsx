import React from "react";
import ActionMenu from "@/components/shared/ActionMenu";
import Image from "next/image";

const CommonActionMenu = ({ file, handleDownload, handleShare, handleDelete, isDownloading, t }) => {
  return (
    <ActionMenu menuTypeOf="user">
      {(closeMenu) => (
        <div className="popover-custom -left-[2px] report-table table-popover absolute py-2 right-0 mt-2 w-[145px] bg-white shadow-lg rounded-lg z-10">
          {file.file_name && (
            <button
              disabled={isDownloading}
              onClick={() => {
                handleDownload();
                closeMenu();
              }}
              className="flex items-center w-full gap-2 px-4 py-2 text-left text-[#5A6A85] hover:bg-gray-100 bg-white border-b border-[#DEE1E7]"
            >
              <Image width={15} height={15} src="/images/downloadIcon.svg" alt="Download Report" />
              {t("patientModule.download")}
            </button>
          )}
          {/* {file.file_name && (
          <button
            disabled={isDownloading}
            onClick={handleShare}
            className="flex items-center w-full gap-2 px-4 py-2 text-left text-[#5A6A85] hover:bg-gray-100 bg-white border-b border-[#DEE1E7]"
          >
            <Image
              width={15}
              height={15}
              src="/images/shareIcon.svg"
              alt="Share Report"
            />
            {t("common.actionButtons.share")}
          </button>
        )} */}

          <button
            disabled={isDownloading}
            onClick={() => {
              handleDelete();
              closeMenu();
            }}
            className="flex items-center w-full gap-2 px-4 py-2 text-left text-textRed hover:bg-gray-100 bg-white"
          >
            <Image width={15} height={15} src="/images/deleteIcon.svg" alt="Delete Report" />
            {t("patientModule.delete")}
          </button>
        </div>
      )}
    </ActionMenu>
  );
};

export default CommonActionMenu;
