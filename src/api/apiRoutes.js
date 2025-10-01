export const patientApiRoutes = {
  user: "/api/user",
  myData: "/api/user/my-all-upload-files",
  checkRoutes: "/api/auth/user/login/check-type",
  userLogin: "/api/auth/user/login",
  resetPassword: "/api/user/reset-password",
  createPassword: "/api/user/create-password",
  saveMissingFields: "/api/user/save-missing-details",
  newUser: "/api/user/register-user",
  sendOtp: "/api/auth/user/send-otp",
  verifyContact: "/api/auth/user/verify-contact",
  uploadReport: "/api/user/my-upload",
  downloadReports: "/api/report/download-report",
  reportList: "/api/report/report-list",
  report: "/api/report",
  sendEmailOtp: "/api/auth/user/verify-email",
  verifyEmailOtp: "/api/auth/user/verify-email-otp",
  acceptTerms: "/api/user/accept-consent",
  getFlahyReports:"/api/report/user-flahy-report"
};

export const adminApiRoutes = {
  dashboard: "/api/admin/dashboard",
  allPartners: "/api/admin/all-partner",
  allPatients: "/api/admin/all-patient",
  getRoles: "/api/admin/get-roles",
  updateSample: "/api/admin/update-sample",
  createPartner: "/api/admin/create-partner",
  createPatient: "/api/admin/create-patient",
  downloadReport: "/api/report/download-report",
  getCancerType: "/api/user/get-cancer-types",
  userUpdate: "/api/user",
  resetPassword: "/api/user/reset-password",
  userProfile: "/api/user/profile",
  createReport: "/api/admin/create-user-sample-report",
  uploadReport: "/api/admin/upload-report-file",
  delete: "/api/user/",
  deletePartner: "/api/admin/partner/",
  deletePatient: "/api/admin/patient/",
  reportFilter: "/api/report/filter",
  createReport: "/api/admin/create-user-sample-report",
  uploadReport: "/api/admin/upload-report-file",
  delete: "/api/user/",
  exportReports: "/api/admin/download-pending-reports",
  orders: "/api/admin/all-orders"
};

export const downloadApi = {
  downloadReport: "/api/report/download-report",
};

export const deviceToken = {
  delete: "/api/user/delete-device-token",
  save: "/api/user/save-device-token",
};

export const notifications = {
  getNotification: "/api/notifications",
  readNotification: "/api/notifications/read",
};

export const labRoutes = {
  updateTwoFA: "/api/user/update-two-fa"
}

export const landingPageRoutes = {
  reachOut: "/show-interest",
  userReachOut: "/user-lead-interest",
  registerInterest: "/register-interest",
  partnerReachOut: "/partner-lead-interest"
}
  
export const FlahyClarityRoutes = {
  requestAppointment:"/request-appointment",
  requestCallback:"/request-callback"
}

