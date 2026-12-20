import type {CapacitorConfig} from "@capacitor/cli";
const config:CapacitorConfig={
  appId:"dev.meytreex.klient",
  appName:"Meytreex Klient",
  webDir:"dist",
  server:{androidScheme:"https"},
  plugins:{CapacitorHttp:{enabled:true}},
};
export default config;
