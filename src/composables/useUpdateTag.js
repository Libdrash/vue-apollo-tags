import { useMutation } from "@vue/apollo-composable";
import gql from "graphql-tag";
import { computed } from "vue";
import { useRouter } from "vue-router";

const UPDATE_TAGS_MUTATION = gql`
  mutation UpdateTag($tagId: ID!, $input: UpdateTagInput!) {
    updateTag(tagId: $tagId, input: $input) {
      id
      name
    }
  }
`;

export const useUpdateTag = () => {
  const {
    mutate: updateTag,
    loading,
    error,
    onDone,
  } = useMutation(UPDATE_TAGS_MUTATION);

  const router = useRouter();

  onDone((result) => {
    router.push("/");
  });

  return { updateTag };
};
