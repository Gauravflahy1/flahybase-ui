export const patientApiRoutes = {
  user: "/api/user",
  myData: "/api/user/my-all-upload-files",
  checkRoutes: "/api/auth/user/login/check-type",
  userLogin: "/api/auth/user/login",
  resetPassword: "/api/user/reset-password",
  createPassword: "create-password",
  saveMissingFields: "/api/user/save-missing-details",
  sendOtp: "/api/auth/user/send-otp",
};

export const adminApiRoutes = {
  dashboard: "/api/admin/dashboard",
  allPartners:"/api/admin/all-partner",
  allPatients:"/api/admin/all-patient",
  getRoles:"/api/admin/get-roles",
  createPartner:"/api/admin/create-partner",
  createPatient:"/api/admin/create-patient",
  downloadReport:"/api/report/download-report",
  getCancerType: "/api/user/get-cancer-types",
  userUpdate: "/api/user",
  resetPassword: "/api/user/reset-password" ,
  userProfile: "/api/user/profile",
  createReport: "/api/report/create-user-sample",
  uploadReport: "/api/admin/upload-report-file",
  delete: "/api/user/",
  getNotification: "/api/notifications", 
};
