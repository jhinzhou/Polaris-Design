import type { PolarisLocale } from './types'

export const enUS: PolarisLocale = {
  name: 'en-US',
  aria: {
    close: 'Close',
    closeNotification: 'Close notification',
    closePreview: 'Close preview',
    closeSidebar: 'Close sidebar',
    closeTab: 'Close tab',
    addTab: 'Add tab',
    clear: 'Clear',
    hidePassword: 'Hide password',
    showPassword: 'Show password',
    breadcrumb: 'Breadcrumb',
    more: 'More',
    inPageNavigation: 'On this page',
    decrease: 'Decrease',
    increase: 'Increase',
    remove: value => `Remove ${value}`,
    rate: 'Rating',
    backTop: 'Back to top',
    selectAll: 'Select all',
    selectRow: index => `Select row ${index}`,
    currentValue: value => `Current value ${value}`,
    otpDigit: index => `Verification code digit ${index}`,
    toggleSidebar: 'Toggle sidebar',
    collapse: 'Collapse',
    expand: 'Expand',
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    slide: index => `Go to slide ${index}`,
    carousel: 'Carousel'
  },
  common: { confirm: 'Confirm', cancel: 'Cancel', loading: 'Loading', empty: 'No data' },
  pagination: {
    label: 'Pagination',
    total: total => `${total} items`,
    pageSize: size => `${size} / page`,
    previous: 'Previous page',
    next: 'Next page',
    jumper: 'Go to',
    page: 'page'
  },
  calendar: { previousMonth: 'Previous month', nextMonth: 'Next month' }
}

export default enUS
