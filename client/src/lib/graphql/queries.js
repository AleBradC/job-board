import { HttpLink } from "@apollo/client/link/http";
import { SetContextLink } from "@apollo/client/link/context";
import { getAccessToken } from "../auth.js";
import { ApolloClient, InMemoryCache, gql } from "@apollo/client";

const httpLink = new HttpLink({
  uri: "http://localhost:9000/graphql",
});

const authLink = new SetContextLink(({ headers }) => {
  const accessToken = getAccessToken();

  if (accessToken) {
    return {
      headers: {
        ...headers,
        Authorization: `Bearer ${accessToken}`,
      },
    };
  }

  return { headers };
});

export const apolloClient = new ApolloClient({
  cache: new InMemoryCache(),
  link: authLink.concat(httpLink),
  // defaultOptions: {
  //   query: {
  //     fetchPolicy: "network-only",
  //   },
  //   watchQuery: {
  //     fetchPolicy: 'network-only'
  //   }
  // },
});

export const jobDetailFragment = gql`
  fragment JobDetail on Job {
    id
    date
    title
    description
    company {
      id
      name
    }
  }
`;

// Queries
export const jobByIdQuery = gql`
  query JobById($id: ID!) {
    job(id: $id) {
      ...JobDetail
    }
  }
  ${jobDetailFragment}
`;

export const companyByIdQuery = gql`
  query CompanyById($id: ID!) {
    company(id: $id) {
      id
      name
      description
      jobs {
        id
        date
        title
      }
    }
  }
`;

export const jobsQuery = gql`
  query {
    jobs {
      id
      date
      title
      company {
        id
        name
      }
    }
  }
`;

export const createJobMutation = gql`
  mutation CreateJob($input: CreateJobInput!) {
    job: createJob(input: $input) {
      ...JobDetail
    }
  }
  ${jobDetailFragment}
`;

// export const createJob = async ({ title, description }) => {
//   const mutation = gql`
//     mutation CreateJob($input: CreateJobInput!) {
//       job: createJob(input: $input) {
//         ...JobDetail
//       }
//     }
//     ${jobDetailFragment}
//   `;

//   const { data } = await apolloClient.mutate({
//     mutation,
//     variables: {
//       input: {
//         title,
//         description,
//       },
//     },
//     update: (cache, { data }) => {
//       cache.writeQuery({
//         query: jobByIdQuery,
//         variables: { id: data.job.id },
//         data,
//       });
//     },
//   });
//   return data.job;
// };

// export const getJobs = async () => {
//   const query = gql`
//     query {
//       jobs {
//         id
//         date
//         title
//         company {
//           id
//           name
//         }
//       }
//     }
//   `;
//   const { data } = await apolloClient.query({
//     query,
//     fetchPolicy: "network-only",
//   });
//   return data.jobs;
// };

// export const getJob = async (id) => {
//   const { data } = await apolloClient.query({
//     query: jobByIdQuery,
//     variables: { id },
//   });
//   return data.job;
// };

// export const getCompany = async (id) => {
//   const { data } = await apolloClient.query({
//     query: companyByIdQuery,
//     variables: { id },
//   });
//   return data.company;
// };

export const deleteJob = async () => {};
export const updateJob = async () => {};
