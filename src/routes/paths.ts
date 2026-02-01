const ROOTS = {
  AUTH: "/auth",
  DASHBOARD: "/external-exposure/dashboard",
};

export const paths = {
  auth: {
    signIn: `${ROOTS.AUTH}/sign-in`,
    signUp: `${ROOTS.AUTH}/sign-up`,
    companyDetail: `${ROOTS.AUTH}/company-detail`,
  },
  externalExposure: {
    dashboard: ROOTS.DASHBOARD,
  },
};
