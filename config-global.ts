import { paths } from "@/routes/paths";

export type ConfigValue = {
  appName: string;
  apiUrl: string;
  assetsDir: string;
  auth: {
    method: "jwt";
    skip: boolean;
    redirectPath: string;
  };
};

export const CONFIG: ConfigValue = {
  appName: "Clypeus App",
  apiUrl: process.env.NEXT_PUBLIC_SERVER_URL ?? "",
  bss: process.env.NEXT_PUBLIC_ASSETS_DIR ?? "",
  auth: {
    method: "jwt",
    skip: false,
    redirectPath: paths.externalExposure.dashboard,
  },
};
