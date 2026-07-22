<script setup lang="ts">
import { computed } from 'vue'
import { parseDate } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'
import {
  RangeCalendarCell, RangeCalendarCellTrigger, RangeCalendarGrid, RangeCalendarGridBody,
  RangeCalendarGridHead, RangeCalendarGridRow, RangeCalendarHeadCell, RangeCalendarHeader,
  RangeCalendarHeading, RangeCalendarNext, RangeCalendarPrev, RangeCalendarRoot
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { useLocale } from '../locale'

export interface DateRangeValue { start?: string; end?: string }

const props = withDefaults(defineProps<{
  modelValue?: DateRangeValue | null
  numberOfMonths?: number
  locale?: string
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
  weekdayFormat?: 'narrow' | 'short' | 'long'
  fixedWeeks?: boolean
  pagedNavigation?: boolean
  disabled?: boolean
  readonly?: boolean
  min?: string
  max?: string
  maximumDays?: number
  calendarLabel?: string
  previousLabel?: string
  nextLabel?: string
}>(), {
  numberOfMonths: 2,
  weekStartsOn: 1,
  weekdayFormat: 'short',
  fixedWeeks: true,
  pagedNavigation: false
})
const localeConfig = useLocale()
const actualLocale = computed(() => props.locale ?? localeConfig.value.name)

const emit = defineEmits<{
  (event: 'update:modelValue', value: DateRangeValue): void
  (event: 'change', value: DateRangeValue): void
}>()

function toDate(value?: string): DateValue | undefined {
  if (!value) return undefined
  try { return parseDate(value) } catch { return undefined }
}

const rekaValue = computed(() => props.modelValue ? {
  start: toDate(props.modelValue.start),
  end: toDate(props.modelValue.end)
} : undefined)

function updateValue(value: { start?: DateValue; end?: DateValue }) {
  const next = { start: value.start?.toString(), end: value.end?.toString() }
  emit('update:modelValue', next)
  if (next.start && next.end) emit('change', next)
}
</script>

<template>
  <RangeCalendarRoot
    v-slot="{ grid, weekDays }"
    class="pl-range-calendar"
    :model-value="rekaValue"
    :number-of-months="numberOfMonths"
    :locale="actualLocale"
    :week-starts-on="weekStartsOn"
    :weekday-format="weekdayFormat"
    :fixed-weeks="fixedWeeks"
    :paged-navigation="pagedNavigation"
    :disabled="disabled"
    :readonly="readonly"
    :min-value="toDate(min)"
    :max-value="toDate(max)"
    :maximum-days="maximumDays"
    :calendar-label="calendarLabel"
    @update:model-value="updateValue"
  >
    <RangeCalendarHeader class="pl-range-calendar__header">
      <RangeCalendarPrev class="pl-range-calendar__nav" :aria-label="previousLabel ?? localeConfig.calendar.previousMonth"><ChevronLeft :size="16" /></RangeCalendarPrev>
      <RangeCalendarHeading class="pl-range-calendar__heading" />
      <RangeCalendarNext class="pl-range-calendar__nav" :aria-label="nextLabel ?? localeConfig.calendar.nextMonth"><ChevronRight :size="16" /></RangeCalendarNext>
    </RangeCalendarHeader>
    <div class="pl-range-calendar__months">
      <RangeCalendarGrid v-for="month in grid" :key="month.value.toString()" class="pl-range-calendar__grid">
        <RangeCalendarGridHead>
          <RangeCalendarGridRow class="pl-range-calendar__row">
            <RangeCalendarHeadCell v-for="day in weekDays" :key="day" class="pl-range-calendar__weekday">{{ day }}</RangeCalendarHeadCell>
          </RangeCalendarGridRow>
        </RangeCalendarGridHead>
        <RangeCalendarGridBody>
          <RangeCalendarGridRow v-for="(week, weekIndex) in month.rows" :key="weekIndex" class="pl-range-calendar__row">
            <RangeCalendarCell v-for="day in week" :key="day.toString()" :date="day" class="pl-range-calendar__cell">
              <RangeCalendarCellTrigger :day="day" :month="month.value" class="pl-range-calendar__day">{{ day.day }}</RangeCalendarCellTrigger>
            </RangeCalendarCell>
          </RangeCalendarGridRow>
        </RangeCalendarGridBody>
      </RangeCalendarGrid>
    </div>
  </RangeCalendarRoot>
</template>
