export const getValidPayload = (data) => {
    return Object.fromEntries(
        Object.entries(data).filter(([_, value]) => value !== undefined && value !== null && value !== "")
    );
};

export const toLowerCase = (text) => {
    return text ? text.toLowerCase() : '';
  };

export const todayDate = new Date().toISOString().split("T")[0] // Get today's date in yyyy-mm-dd format (if the type is "date")
