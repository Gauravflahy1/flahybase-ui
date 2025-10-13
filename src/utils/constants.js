
export const contactEmail = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahyrecovery.com";
export const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://flahyrecovery.com";
export const name = process.env.NEXT_PUBLIC_APP_OFFICER_NAME || "Jagjit Singh";
export const address = process.env.NEXT_PUBLIC_APP_OFFICER_ADDRESS || "G03, Plot 3, Sector 26, Madhya Marg,  Chandigarh, India, 160101.";

export const languages = [
  { code: "en", name: "English" },
  { code: "hi", name: "हिंदी" },
  { code: "bn", name: "বাংলা" },
  { code: "mr", name: "मराठी" },
  { code: "ta", name: "தமிழ்" },
  { code: "te", name: "తెలుగు" },
  { code: "gu", name: "ગુજરાતી" },
  { code: "ur", name: "اردو" },
  { code: "pa", name: "ਪੰਜਾਬੀ" },
  { code: "kn", name: "ಕನ್ನಡ" },
  { code: "or", name: "ଓଡିଆ" },
  { code: "ml", name: "മലയാളം" },
];

export const countryCodeIndia = "+91"

export const defaultLocale = "en"

export const locales = ['en', 'hi', 'bn', 'mr', 'ta', 'te', 'gu', 'ur', 'pa', 'kn', 'or', 'ml']

export const activeFilterType = {
  pending: "pending"
}

export const pageSizeOptions = [5, 10, 20];

export const fileType = ['pdf', 'png', 'jpeg', 'jpg', 'dcm'];

export const mimeTypes = {
  png: "image/png",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  pdf: "application/pdf",
  dcm: "application/dicom",
};

export const imageMaxSize = 15;

export const loginType = {
  otp: 1,
  password: 2,
};
export const phoneNumberValidation = {
  minLength: 10,
  maxLength: 13,
};

export const userTypes = {
  admin: "admin",
  lab: "organization",
  user: "user",
};

export const localstorageKeys = {
  user: "user",
  token: "auth_token",
  userType: "user_type",
  loginUserId: "login_user_id",
};

export const weekFilterData = (t) => {
  return [
    {
      label: t("AdminPatients.selectOptions.all"),
      value: "",
    },
    {
      label: t("AdminPatients.selectOptions.currentWeek"),
      value: JSON.stringify(getCurrentWeekDates()),
    },
    {
      label: t("AdminPatients.selectOptions.previousWeek"),
      value: JSON.stringify(getPreviousWeekDates()),
    },
    {
      label: t("AdminPatients.selectOptions.currentMonth"),
      value: JSON.stringify(getCurrentMonthDates()),
    },
  ];
};

export const filterReport = (t) => {
  return [
    {
      label: t("AdminPatients.selectOptions.all"),
      value: "",
    },
    {
      label: t("AdminPatients.selectOptions.completed"),
      value: "completed",
    },
    {
      label: t("AdminPatients.selectOptions.pending"),
      value: "pending",
    },
  ];
};
export const gender = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Non-binary", value: "other" },
];

export const countries = (t) => [
  { label: t("common.selectText"), value: "" },
  { label: "India", value: "INDIA" },
  { label: "United States", value: "USA" },
  { label: "Canada", value: "CANADA" },
];

export const activeTabs = {
  profile: "profile",
  changePassword: "change-password",
  twoFactorAuthentication: "two-factor-authentication",
};

export const profileTab = "profile";
export const changePassswordTab = "change-password";

export const phoneCodes = ["+91", "+1", "+44"];

export const REPORT_TYPE = {
  onlyReport: 1, // when filling fields manually
  userAndReport: 2, //when fetching details using flahyID (lookup)
};

// Helper function to format dates

export const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// Get start and end dates for the current week
export const getCurrentWeekDates = () => {
  const today = new Date();
  const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(endOfWeek.getDate() + 6);
  return { start: formatDate(startOfWeek), end: formatDate(endOfWeek) };
};

// Get start and end dates for the previous week
export const getPreviousWeekDates = () => {
  const today = new Date();
  const startOfPreviousWeek = new Date(
    today.setDate(today.getDate() - today.getDay() - 7)
  );
  const endOfPreviousWeek = new Date(startOfPreviousWeek);
  endOfPreviousWeek.setDate(endOfPreviousWeek.getDate() + 6);
  return {
    start: formatDate(startOfPreviousWeek),
    end: formatDate(endOfPreviousWeek),
  };
};

// Get start and end dates for the current month
export const getCurrentMonthDates = () => {
  const today = new Date(); // This ensures 'today' is the system's current date.
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1); // First day of the current month
  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0); // Last day of the current month
  return { start: formatDate(startOfMonth), end: formatDate(endOfMonth) };
};

export const getFirstLetter = (name) => {
  if (name && typeof name === "string") {
    return name.trim().charAt(0).toUpperCase();
  }
  return ""; // Return an empty string if the input is invalid
};

// max length handle change
export const handleInputChange = (e, maxLength, regex = null) => {
  let value = e.target.value;
  if (regex) {
    value = value.replace(regex, '');
  }
  if (maxLength) {
    value = value.slice(0, maxLength);
  }
  e.target.value = value;
};

export const paymentSlugs = {
  recovery: { name: "Flahy Recovery", slug: "oncology", productId: "flahyrecovery" },
  clarity: { name: "Flahy Clarity", slug: "flahyclarity", productId: "flahyclarity" },
  neuro: { name: "Flahy Neuro", slug: "flahyneuro", productId: "flahyneuro" },
  neuro: { name: "Flahy Life", slug: "flahylife", productId: "flahylife" },
};


export const paymentCountries = [
  { label: "Select Country", value: "" },
  { label: "India", value: "INDIA" },
  { label: "United States", value: "USA" },
  { label: "Canada", value: "CANADA" },
];