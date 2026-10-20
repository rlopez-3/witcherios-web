import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'es'],
  defaultLocale: 'en',
  localePrefix: 'always'
});

export const locales = routing.locales;
export const localePrefix = routing.localePrefix;

export const {Link, redirect, usePathname, useRouter} =
  createNavigation(routing);