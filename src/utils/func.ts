export const isDev = ()=> {
    if(process.env.NODE_ENV === "development"){
        return true
    } else {
        return false
    }
}

export const normalizePhone = (phone: string): string => {
  const cleaned = phone.trim().replace(/\s/g, "");

  if (/^0[789]\d{9}$/.test(cleaned)) {
    return `+234${cleaned.slice(1)}`;
  }

  return cleaned;
};