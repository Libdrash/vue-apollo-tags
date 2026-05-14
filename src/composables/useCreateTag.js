import { useMutation } from "@vue/apollo-composable";
import gql from "graphql-tag";
import { computed } from "vue";
import { useRouter } from "vue-router";

const CREATE_TAGS_MUTATION = gql`
  mutation CreateTag($input: CreateTagInput!) {
    createTag(input: $input) {
      id
      name
    }
  }
`;

export const useCreateTag = () => {
  const {
    mutate: createTag,
    loading,
    error,
    onDone,
  } = useMutation(CREATE_TAGS_MUTATION, {
    update: (cache) => {
      cache.evict({ fieldName: "tags" });
      cache.gc();
    },
  });

  const router = useRouter();

  onDone((result) => {
    router.push("/");
  });

  return { createTag };
};
