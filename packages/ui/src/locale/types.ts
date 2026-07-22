export interface PolarisLocale {
  /** BCP 47 locale identifier used by Intl and date primitives. */
  name: string
  aria: {
    close: string
    closeNotification: string
    closePreview: string
    closeSidebar: string
    closeTab: string
    addTab: string
    clear: string
    hidePassword: string
    showPassword: string
    breadcrumb: string
    more: string
    inPageNavigation: string
    decrease: string
    increase: string
    remove: (value: string) => string
    rate: string
    backTop: string
    selectAll: string
    selectRow: (index: number) => string
    currentValue: (value: string | number) => string
    otpDigit: (index: number) => string
    toggleSidebar: string
    collapse: string
    expand: string
    previousSlide: string
    nextSlide: string
    slide: (index: number) => string
    carousel: string
  }
  common: {
    confirm: string
    cancel: string
    loading: string
    empty: string
  }
  pagination: {
    label: string
    total: (total: number) => string
    pageSize: (size: number) => string
    previous: string
    next: string
    jumper: string
    page: string
  }
  calendar: {
    previousMonth: string
    nextMonth: string
  }
}
