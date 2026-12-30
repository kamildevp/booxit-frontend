import type { PaginatorItem, PaginatorRequest } from '~~/types/api'
import type { ZodObject } from 'zod'
import type { FiltersState, SortingState } from '~~/types/list'

type ListQuery = ReturnType<typeof parseListQuery>

export function useList<R extends PaginatorRequest>(
  path: R,
  filtersSchema?: ZodObject,
  sortableColumns?: SortingState,
  appendDataOnPageChange: boolean = false,
) {
  const route = useRoute()
  const router = useRouter()
  const parsedQuery = computed(() => parseListQuery(route.query, filtersSchema, sortableColumns))
  const dataAcc: Ref<PaginatorItem<R>[] | undefined> = ref(undefined)
  const {
    items,
    pending,
    error,
    resultsCount,
    page,
    pageSize,
    pagesCount,
    filtersState,
    sortingState,
    refresh,
  } = useStore(
    path,
    parsedQuery.value.page,
    parsedQuery.value.pageSize,
    [...parsedQuery.value.filtersState],
    [...parsedQuery.value.sortingState],
    false,
  )

  const data = computed(() => !appendDataOnPageChange || !dataAcc.value ? items.value : dataAcc.value)

  if (appendDataOnPageChange) {
    watch(items, value => updateDataAcc(value), {
      immediate: true,
    })
  }

  watch(page, () => {
    if (page.value === parsedQuery.value.page) {
      return
    }
    updateQuery(filtersState.value, sortingState.value, !appendDataOnPageChange)
  })

  watch(pageSize, () => {
    if (pageSize.value === parsedQuery.value.pageSize) {
      return
    }
    updateQuery(filtersState.value, sortingState.value, true, appendDataOnPageChange ? 1 : page.value)
  })

  watch(parsedQuery, async (value, oldValue) => {
    if (!isNextPage(value, oldValue)) {
      dataAcc.value = undefined
    }
    filtersState.value = [...value.filtersState]
    sortingState.value = [...value.sortingState]
    page.value = value.page
    pageSize.value = value.pageSize
    await refresh()
  })

  function updateDataAcc(value?: PaginatorItem<R>[]) {
    if (!value) {
      return
    }

    dataAcc.value = [...(dataAcc.value ?? []), ...value]
  }

  function isNextPage({ page, ...list }: ListQuery, { page: oldPage, ...oldList }: ListQuery) {
    return page === oldPage + 1 && JSON.stringify(list) === JSON.stringify(oldList)
  }

  function updateFiltersAndSorting(newFiltersState: FiltersState, newSortingState: SortingState, replace: boolean = false) {
    updateQuery(newFiltersState, newSortingState, !replace, 1)
  }

  function updateQuery(newFiltersState: FiltersState, newSortingState: SortingState, push: boolean = true, newPage: number = page.value) {
    const query = createListQuery(newPage, pageSize.value, [...newFiltersState], [...newSortingState])
    if (push) {
      router.push({ query })
    }
    else {
      router.replace({ query })
    }
  }

  return {
    data,
    pending,
    error,
    resultsCount,
    page,
    pageSize,
    pagesCount,
    filtersState,
    sortingState,
    updateFiltersAndSorting,
  }
}
