import { useMutation } from "@vue/apollo-composable";
import gql from "graphql-tag";
import { computed } from "vue";
import { useRouter } from "vue-router";
import { PAGINATED_TAGS_QUERY } from "./usePaginatedTags";

const DELETE_TAGS_MUTATION = gql`
  mutation DeleteTag($tagId: ID!) {
    deleteTag(tagId: $tagId) {
      id
    }
  }
`;

export const useDeleteTag = () => {
  const {
    mutate: deleteTag,
    loading,
    error,
    onDone,
  } = useMutation(DELETE_TAGS_MUTATION, {
    update: (cache, { data }) => {
      const deletedTag = data?.deleteTag;
      console.log(deletedTag);
      if (!deletedTag) return;
      const variables = { page: 1, pageSize: 10 };
      // cache.evict({ fieldName: "tags" });
      console.log(`Tag:${deletedTag.id}`);

      // cache.evict({ id: `Tag:${deletedTag.id}` });
      cache.evict({ id: `Tag:${JSON.stringify({ id: deletedTag.id })}` });

      cache.gc();
      console.log(`Evicted Tag:${deletedTag.id} from cache`);

      const after = cache.extract();
      console.log("Cache keys AFTER:", Object.keys(after));
      console.log("Tags query result AFTER:", after.ROOT_QUERY?.tags);
      const tagsData = after.ROOT_QUERY?.tags;
      if (tagsData && tagsData.items) {
        console.log("Items after deletion:", tagsData.items);
        // Там могут быть null или старые ссылки!
      }
    },
  });

  return { deleteTag };
};
