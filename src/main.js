import { createApp, h, provide } from "vue";
import "./style.css";
import App from "./App.vue";
import { DefaultApolloClient } from "@vue/apollo-composable";

import {
  ApolloClient,
  createHttpLink,
  InMemoryCache,
} from "@apollo/client/core";
import router from "./router";

const graphqlUrl =
  import.meta.env.VITE_GRAPHQL_URL || "http://localhost:4000/graphql";

// HTTP connection to the API
const httpLink = createHttpLink({
  uri: graphqlUrl,
});

// Cache implementation
const cache = new InMemoryCache({
  typePolicies: {
    Tag: {
      keyFields: ["id"],
    },
    Query: {
      fields: {
        tags: {
          keyArgs: ["pageSize"],
          merge(existing, incoming, { args }) {
            const page = args?.page ?? incoming.page ?? 1;
            const size = args?.pageSize ?? incoming.pageSize ?? 0;
            const start = Math.max((page - 1) * size, 0);
            const mergedItems = existing?.items ? existing.items.slice(0) : [];

            incoming.items.forEach((item, index) => {
              mergedItems[start + index] = item;
            });

            return {
              ...incoming,
              items: mergedItems,
            };
          },
        },
      },
    },
  },
});

// Create the apollo client
const apolloClient = new ApolloClient({
  link: httpLink,
  cache,
});

const app = createApp({
  setup() {
    provide(DefaultApolloClient, apolloClient);
  },
  render: () => h(App),
});

app.use(router).mount("#app");
