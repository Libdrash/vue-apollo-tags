import { useQuery } from "@vue/apollo-composable";
import gql from "graphql-tag";
import { computed, watch } from "vue";

export const TAG_QUERY = gql`
  query GetTag($id: ID!) {
    tag(id: $id) {
      id
      name
    }
  }
`;

export function useTag(tagId) {
  const { result, loading, error, refetch } = useQuery(
    TAG_QUERY,
    () => ({
      id: tagId,
    }),
    {
      enabled: !!tagId,
    },
  );
  const tag = computed(() => result.value?.tag.name ?? "");

  return { tag, loading };
}
