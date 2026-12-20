import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.tatku.app",
  appName: "Tatku",
  webDir: "dist",
  server: {
    androidScheme: "https",
  },
};

export default config;
