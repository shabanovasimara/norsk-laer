// Yalnız sayt daxili yollara qayıtmağa icazə veririk (open redirect qarşısı)
export const safeReturnTo = (value: string | null) =>
  value && value.startsWith("/") && !value.startsWith("//") ? value : null;
