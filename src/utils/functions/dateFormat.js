import dayjs from "dayjs";

export function formatDateToDDMMYYYY(dateString) {
    return dayjs(dateString).format("DD/MM/YYYY");
  }

  export const formatDate = (date) => {
    return dayjs(date).format('MMM D, YYYY');
  };
  

export const formatToCustomDate = (isoDate) => {
  return dayjs(isoDate).format("MMM DD,YYYY");
};