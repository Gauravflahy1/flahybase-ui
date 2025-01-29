"use client";
import { useRef } from "react";
import { patientApiRoutes } from "@/api/apiRoutes";
import Image from "next/image";
import { useState } from "react";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { toast } from "react-toastify";
import { useTranslations } from "next-intl";
import { defaultLocale, imageMaxSize, localstorageKeys } from "@/utils/constants"


export default function UploadReportDashboard({ onUploadComplete }) {
  const fileInputRef = useRef(null);

  const t = useTranslations();
  const locale = getCookieInClient('NEXT_LOCALE') || defaultLocale
  const [loading, setLoading] = useState(false);
  const [uploadFile, setUploadFile] = useState({});

  const onSelectFile = async (e) => {
    e.preventDefault();
    let files;
    if (e.dataTransfer) {
      files = e.dataTransfer.files;
    } else if (e.target) {
      files = e.target.files;
    }

    try {
      if (files && files[0]) {
        let formData = new FormData();
        const file = files[0];
        const sizeInMb = file?.size / 1000000;
        if (sizeInMb > imageMaxSize) {
          toast.error(
            t("patientModule.fileSizeExceeds", {
              imageSize: imageMaxSize,
            })
          );
          setUploadFile({});
          return;
        }

        setUploadFile(file);
        formData.append("file", file);
        setLoading(true);

        await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}${patientApiRoutes.uploadReport}`,
          {
            method: "POST",
            body: formData,
            headers: {
              Authorization: `Bearer ${getCookieInClient(
                localstorageKeys.token
              )}`,
              "Accept-Language": locale,
            },
          }
        )
          .then(async (res) => {
            const result = await res.json();
            if (result.errors) {
              toast.error(result.errors[0].message);
              setUploadFile({});
              return;
            }

            if (result) {
              toast.success(result.message);
              setUploadFile({});
              onUploadComplete();
            }
          })
          .catch((err) => {
            console.log({ error: err });
          });

        // Reset file input using ref
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }
    } catch (e) {
      console.log({ fetch_error: e });
    } finally {
      setUploadFile({});
      setLoading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onSelectFile(e);
  };

  return (
    <div className="w-full">
      <form className="flex gap-8 items-center flex-wrap sm:flex-nowrap">
        {/* Upload report by drag and drop */}
        <div
          className="flex items-center justify-center w-full"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <label
            htmlFor="dropzone-file"
            className="px-6 py-7 flex items-center justify-center w-full cursor-pointer"
          >
            <div className="flex items-center gap-4 justify-center">
              <Image
                src="/images/user-report-upload-icon.svg"
                alt="Account Settings Icon"
                width={55}
                height={42}
              />
              {uploadFile?.name ? (
                <p className="leading-[18px] md:text-lg text-base font-medium">
                  {loading ? `${t("patientModule.processingText")}` : uploadFile.name}
                </p>
              ) : (
                <p className="leading-[18px] md:text-lg text-base font-medium">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: "Upload",
                    }}
                  />
                </p>
              )}
            </div>
            <input
              id="dropzone-file"
              type="file"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png,.dcm"
              ref={fileInputRef}
              onChange={(e) => onSelectFile(e)}
            />
          </label>
        </div>
      </form>
    </div>
  );
}
