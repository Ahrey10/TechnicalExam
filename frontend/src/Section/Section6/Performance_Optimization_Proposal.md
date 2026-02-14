# Given a page that loads 5,000 attendance logs from multiple modules, propose improvements in:
    • Rendering
        >   I will split large components into smaller ones, use v-for with stable :key, and consider shallowRef for large reactive arrays to reduce unnecessary reactivity.
    • API batching
        >   Here, I will fetch data in smaller chunks (e.g., 500 logs per request) and combine multiple module requests when possible to reduce server load.
    • Caching
        >   Here, I will store fetched logs in Pinia or local storage to prevent repeated API calls; use stale-while-revalidate for frequently accessed data.
    • Virtualization
        >   I will implement virtual scrolling (e.g., vue-virtual-scroller) to render only visible rows, reducing DOM nodes from 5,000 → ~50 at a time..
    • Lazy-loading
        >   Here, I will lazy-load non-critical components and fetch attendance logs on-demand (e.g., pagination, infinite scroll, or tab-based loading).