import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://blog.abluestar.com',
  output: 'static',
  // Old URLs from slugs that were not kebab-case (renamed 2026-12-04). Keep these so
  // existing links and search results still land on the post.
  redirects: {
    '/the-procedure-entry-point_except_handler4_common-could-not-be-located-in-the-dynamic-link-library-msvcrtdll/': '/the-procedure-entry-point-except-handler4-common-could-not-be-located-in-the-dynamic-link-library-msvcrtdll/',
    '/php_info-fatal-error-call-to-undefined-function-php_info-in-homepublic_htmlinfo-php-on-line-2/': '/php-info-fatal-error-call-to-undefined-function-php-info-in-homepublic-htmlinfo-php-on-line-2/',
    '/rgb-led-pov-globe-–-research-other-peoples-projects/': '/rgb-led-pov-globe-research-other-peoples-projects/',
    '/rgb-led-pov-globe-–-software/': '/rgb-led-pov-globe-software/',
    '/day-83-mario_coin/': '/day-83-mario-coin/',
    '/l3dcube-fixing broken-partical-proton-firmware/': '/l3dcube-fixing-broken-partical-proton-firmware/',
    '/notes-from-january_2017/': '/notes-from-january-2017/',
    '/notes-from-february_2017/': '/notes-from-february-2017/',
    '/notes-from-march_2017/': '/notes-from-march-2017/',
    '/notes-from-april_2017/': '/notes-from-april-2017/',
    '/earthquake_kits_for_vancouver/': '/earthquake-kits-for-vancouver/',
    '/notes-from-may_2017/': '/notes-from-may-2017/',
    '/esp8266_neopixel_fastled_workshop_slides/': '/esp8266-neopixel-fastled-workshop-slides/',
    '/glitch-in-the-counterproductive-button–june28-to-july4/': '/glitch-in-the-counterproductive-button-june28-to-july4/',
    '/projects/2015-The100DayProject/': '/projects/2015-the-100-day-project/',
    '/projects/2016-CNCZenGarden/': '/projects/2016-cnc-zen-garden/',
    '/projects/2025-dark-forest/': '/projects/2026-dark-forest/'
  },
  integrations: [
    sitemap({
      // Leave out pages that aren't worth a search result: /about/ (its
      // canonical is the home page), blog pagination, and redirect stubs.
      filter: (page) => !/\/(about|birds|404)\/$|\/blog\/page\//.test(page)
    }),
    icon()
  ],
  markdown: {
    syntaxHighlight: 'shiki'
  },
  vite: {
    server: {
      watch: {
        ignored: ['**/.git/**', '**/dist/**']
      }
    }
  }
});
