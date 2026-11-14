/** Shared look for the four header buttons: identical size, fixed label, filled when active. */
export function navButtonClass(active: boolean): string {
  return `inline-flex items-center justify-center flex-1 min-w-0 px-1 sm:flex-none sm:px-0 sm:w-[116px] whitespace-nowrap text-sm font-semibold py-1.5 rounded-lg border
    transition-all duration-200
    ${
      active
        ? 'bg-emerald-500 text-white border-transparent dark:bg-emerald-500'
        : 'text-emerald-600 dark:text-emerald-400 border-emerald-400 dark:border-emerald-500 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white hover:border-transparent'
    }`;
}
