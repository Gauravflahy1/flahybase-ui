export const getValidPayload = (data) => {
    return Object.fromEntries(
        Object.entries(data).filter(([_, value]) => value !== undefined && value !== null && value !== "")
    );
};
