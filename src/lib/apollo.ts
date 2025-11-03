import { ApolloClient, InMemoryCache, HttpLink, from } from "@apollo/client";
import { bioSerializationLink } from "./serializers/graphqlBioLink";

// Determine projectId and dataset from env, fallback to local/live
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_LOCAL_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_LIVE_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_LOCAL_DATASET || process.env.NEXT_PUBLIC_SANITY_LIVE_DATASET || "production";

const SANITY_GRAPHQL_URL = `https://${projectId}.api.sanity.io/v1/graphql/${dataset}/default`;

if (process.env.NODE_ENV !== 'production') {
  console.log('Sanity GraphQL endpoint:', SANITY_GRAPHQL_URL);
}

export const apolloClient = new ApolloClient({
  link: from([
    bioSerializationLink,
    new HttpLink({ uri: SANITY_GRAPHQL_URL }),
  ]),
  cache: new InMemoryCache(),
});


