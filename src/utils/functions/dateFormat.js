import dayjs from "dayjs";

export function formatDateToDDMMYYYY(dateString) {
    return dayjs(dateString).format("DD/MM/YYYY");
  }