import { Locale } from '@/i18n-config'

const BLOG_TIME_ZONE = 'America/Santo_Domingo'
const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function toCalendarDate(value: string): Date {
  return new Date(DATE_ONLY_PATTERN.test(value) ? `${value}T12:00:00Z` : value)
}

function localeTag(lang: Locale): string {
  return lang === 'es' ? 'es-DO' : 'en-US'
}

export function formatBlogDate(value: string, lang: Locale, style: 'long' | 'medium' = 'long'): string {
  return new Intl.DateTimeFormat(localeTag(lang), {
    dateStyle: style,
    timeZone: BLOG_TIME_ZONE
  }).format(toCalendarDate(value))
}

export function blogDateTime(value: string): string {
  return toCalendarDate(value).toISOString()
}
