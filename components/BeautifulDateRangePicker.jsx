'use client'

import DateRangePicker from '../components/Common/DateRangePicker';

/**
 * Beautiful Date Range Picker - Colorful Variant
 * Wrapped version of DateRangePicker with colorful styling
 */
export default function BeautifulDateRangePicker({ onDateChange }) {
  return (
    <DateRangePicker
      onDateChange={onDateChange}
      variant="colorful"
      label="Select Date Range"
    />
  );
}
