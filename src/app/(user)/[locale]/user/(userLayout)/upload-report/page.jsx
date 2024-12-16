"use client";
import { patientApiRoutes } from "@/api/apiRoutes";
import Image from "next/image";
import { useState } from "react";
import CaptureShot from "./CaptureShot";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { toast } from "react-toastify";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import { useTranslations } from "next-intl";
import { defaultLocale, imageMaxSize, localstorageKeys } from "@/utils/constants";

export default function UploadReport() {
  //hooks
  const t = useTranslations();
  const locale = getCookieInClient('NEXT_LOCALE') || defaultLocale
  const [image, setImage] = useState();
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
            }
          })
          .catch((err) => {
            console.log({ error: err });
          });
      }
    } catch (e) {
      console.log({ fetch_error: e });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <HeaderWithBackButton heading={t("patientModule.uploadReport")} />

      <div className=" bg-white p-4 rounded-lg min-h-[calc(100vh-221px)]">
        <h2 className="text-lg font-semibold pt-3 pb-4 text-lightBlack ">
          {t("patientModule.noDataYet")}
        </h2>
        <form className="align-middle flex gap-8 items-center flex-wrap sm:flex-nowrap">
          {/* ==== code for upload report ==== */}

          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="dropzone-file"
              className="flex items-center justify-center w-full h-28 sm:h-36 border-2 border-dashed border-primary rounded-xl bg-[#D8E8D4] hover:bg-[#d0fcc4] cursor-pointer"
            >
              <div className="flex items-center gap-4 justify-center">
                <Image
                  src="/images/dropfile.svg"
                  alt="Account Settings Icon"
                  width={55}
                  height={42}
                  className="mr-2"
                />
                {uploadFile?.name ? (
                  <p className="leading-[18px] text-sm text-primary font-medium">
                    {loading ? `${t("patientModule.processingText")}` : uploadFile.name}
                  </p>
                ) : (
                  <p className="leading-[18px] text-sm text-primary font-medium">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: t("patientModule.dropFilesHere"),
                      }}
                    />
                  </p>
                )}
              </div>

              <input
                id="dropzone-file"
                type="file"
                className="hidden"
                accept="application/pdf"
                onChange={(e) => onSelectFile(e)}
              />
            </label>
          </div>

          {/* ===== upload report by camera */}
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="camera-file"
              className="flex flex-col items-center justify-center w-full h-28 sm:h-36 border-2 border-dashed border-primary rounded-xl bg-[#D8E8D4] hover:bg-[#d0fcc4] cursor-pointer"
            >
              <div className="text-gray-500">
                <CaptureShot setImage={setImage} image={image} />
              </div>
            </label>
          </div>
        </form>
        <span className="text-red-500 font-semibold text-sm">* {t("patientModule.fileMaxSize", {
                imageSize: imageMaxSize,
              })}</span>
      </div>
    </div>
  );
}
