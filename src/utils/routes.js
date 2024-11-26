import { verify2fa } from "@/actions/userLogin/2faVerification";
import UploadReport from "@/app/(user)/[locale]/user/upload-report/page";

export const patientRoutes = {
  verifyOtp: "/user/auth/otp-verify",
  dashboard: "/user/dashboard",
  setPassword: "user/auth/set-password",
  login: "user/auth/login",
  setDetails: "user/auth/set-details",
};

export const adminRoutes = {
  dashboard: "/admin/dashboard",
  login: "/admin/auth/login",
  verify2fa: "/admin/auth/verify",
  addPartner: "/admin/partners/addPartner",
  reports: "/admin/reports",
  partners: "/admin/partners",
  addPatient: "/admin/patients/addPatient",
  patients: "/admin/patients",
  uploadReport: "/api/admin/upload-report-file",
};