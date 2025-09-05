Frontend:
    Issue: Intentional bug: setState called after component unmount if request is slow
    Solution: There are two option for solving this: this first is using the isMounted flag and the solution is using the standard browser API to cancel fetch request. I prefer the AbortController because when the fetch request is cancelled, it throws the AbortError which can be handled and avoid any side effects.

    Issue: Search
    Solution: Fetch search data on user input, but to prvent overhead, I used setTimeout to debounce user input


Backend
    Issue: Stats recalculation on every request performance issue
    Solution: Since NodeJS is single-threaded, CPU-heavy operations such as the complex calculation we have in the stats module can cause performance issues. I used Worker threads; as this will move the tasks marked for the CPU to seperate threads. This will keep the program runing and responsive while I/O are being handled 