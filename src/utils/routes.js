export const patientRoutes = {
  verifyOtp: "/user/auth/otp-verify",
  dashboard: "/user/dashboard",
  setPassword: "/user/set-password",
  login: "/user/auth/login",
  setDetails: "/user/auth/set-details",
  uploadReport: "/user/upload-report",
  myAccount: "/user/my-account",
  myData: "/user/my-data",
  flayhReports: "/user/flahy-reports",
  allProducts:"/allproduct",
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
  accountSetting: "/account-settings",
  orders:"/admin/orders",
};

export const labRoutes = {
  dashboard: "/organization/dashboard",
  login: "/organization/auth/login",
  verify2fa: "/organization/auth/verify",
  specimenReports: "/organization/specimen-reports",
  patients: "/organization/patients",
};

export const publicRoutes = {
  baseRoute: "/",
  terms: "/terms-condition",
  privacy: "/privacy-policy",
  wavier: "/waiver",
  sitemap: "/sitemap",
  flahylife: "/flahylife",
  flahyclarity: "/flahyclarity",
  flahyneuro: "/flahyneuro",
  oncology: "/oncology",
  therapeutics: '/therapeutics',
  contactus: "/contactus",
};

export const paymentRoutes ={
  verifyPayment: "/verify-payment",
  createOrder : "/create-order"
}


export const currentYear = new Date().getFullYear();