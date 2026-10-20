import { getRequestConfig } from "next-intl/server";
import { routing } from "../navigation";

export default getRequestConfig(async ({ requestLocale }) => {
  // Validamos que el idioma recibido sea uno de los soportados
  let locale = await requestLocale;

  if (
    !locale ||
    !routing.locales.includes(locale as (typeof routing.locales)[number])
  ) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    // Importamos dinámicamente los mensajes JSON desde la raíz
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
