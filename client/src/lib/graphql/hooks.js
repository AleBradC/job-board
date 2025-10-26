import { useQuery, useMutation } from "@apollo/client";
import {
  companyByIdQuery,
  jobByIdQuery,
  jobsQuery,
  createJobMutation,
  jobByIdQuery,
} from "lib/graphql/queries.js";

export const useCompany = (id) => {
  const { data, loading, error } = useQuery(companyByIdQuery, {
    variables: {
      id: id,
    },
  });

  return {
    company: data?.company,
    loading,
    error: Boolean(error),
  };
};

export const useJob = (id) => {
  const { data, loading, error } = useQuery(jobByIdQuery, {
    variables: {
      id: id,
    },
  });

  return {
    job: data?.job,
    loading,
    error: Boolean(error),
  };
};

export const useJobs = () => {
  const { data, loading, error } = useQuery(jobsQuery, {
    fetchPolicy: "network-only",
  });

  return {
    jobs: data?.job,
    loading,
    error: Boolean(error),
  };
};

export const useCreateJob = async () => {
  const [mutate, result] = useMutation(createJobMutation);
  const { loading } = result;

  const createJob = async (title, description) => {
    const {
      data: { job },
    } = await mutate({
      variables: {
        input: {
          title,
          description,
        },
      },
      update: (cache, { data }) => {
        cache.writeQuery({
          query: jobByIdQuery,
          variables: { id: data.job.id },
          data,
        });
      },
    });

    return job;
  };

  return {
    createJob,
    loading,
  };
};
