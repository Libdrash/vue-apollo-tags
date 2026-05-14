import { useQuery } from "@vue/apollo-composable";
import gql from "graphql-tag";
import { computed } from "vue";

export const PAGINATED_TAGS_QUERY = gql`
  query GetTags($page: Int, $pageSize: Int) {
    tags(page: $page, pageSize: $pageSize) {
      items {
        id
        name
      }
      page
      pageSize
      totalCount
      totalPages
    }
  }
`;

export function usePaginatedTags(pageSize = 10) {
  const { result, loading, error, fetchMore } = useQuery(
    PAGINATED_TAGS_QUERY,
    () => ({
      page: 1,
      pageSize,
    }),
  );

  const tags = computed(() => result.value?.tags?.items ?? []);
  const currentPage = computed(() => result.value?.tags?.page ?? 1);
  const totalPages = computed(() => result.value?.tags?.totalPages ?? 1);
  const hasMore = computed(() => currentPage.value < totalPages.value);

  const loadMore = async () => {
    if (loading.value || !hasMore.value) {
      return;
    }

    await fetchMore({
      variables: {
        page: currentPage.value + 1,
        pageSize,
      },
    });
  };

  return {
    currentPage,
    error,
    hasMore,
    loadMore,
    loading,
    result,
    tags,
    totalPages,
  };
}
