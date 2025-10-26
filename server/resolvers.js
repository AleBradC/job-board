import { GraphQLError } from "graphql";
import {
  getJobs,
  getJob,
  getJobsByCompany,
  createJob,
  deleteJob,
  updateJob,
} from "./db/jobs.js";
import { getCompany } from "./db/companies.js";

export const resolvers = {
  Query: {
    job: async (_root, { id }) => {
      const job = await getJob(id);
      if (!job) {
        throwNotFoundError("job", id);
      }
      return job;
    },

    jobs: async () => {
      const jobs = await getJobs();
      if (!jobs || jobs.length === 0) {
        throwNotFoundError("jobs", "");
      }
      return jobs;
    },

    company: async (_root, { id }) => {
      const company = await getCompany(id);
      if (!company) {
        throwNotFoundError("company", id);
      }
      return company;
    },
  },

  Mutation: {
    createJob: (_root, { input: { title, description } }, { user }) => {
      if (!user) {
        throwNotFoundError("Not fount", "");
      }

      return createJob({ companyId: user.companyId, title, description });
    },

    deleteJob: async (_root, { id }, { user }) => {
      if (!user) {
        throwNotFoundError("Not fount", "");
      }

      const job = await deleteJob(id, user.companyId);

      if (!job) {
        throwNotFoundError("jobs", "");
      }
      return job;
    },

    updateJob: (_root, { input: { id, title, description } }, { user }) => {
      if (!user) {
        throwNotFoundError("Not fount", "");
      }

      const job = updateJob({
        id,
        companyId: user.companyId,
        title,
        description,
      });

      if (!job) {
        throwNotFoundError("Not fount", "");
      }
      return job;
    },
  },

  Company: {
    jobs: async (company) => await getJobsByCompany(company.id),
  },

  Job: {
    date: (job) => job.createdAt.slice(0, "yyyy-mm-dd".length),
    company: (job, _args, { companyLoader }) =>
      companyLoader.load(job.companyId),
  },
};

function throwNotFoundError(resource, id) {
  const message = id
    ? `No ${resource} found with id ${id}`
    : `No ${resource} found`;
  throw new GraphQLError(message, {
    extensions: { code: "NOT_FOUND" },
  });
}
