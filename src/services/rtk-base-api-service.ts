import { getSafeSession } from "@/hooks/use-session";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
});

export const appApi = createApi({
  baseQuery: async (args, api, extraOptions) => {
    // Get token from NextAuth (client-side)
    // const session = await getSession();
    const session = await getSafeSession();
    const token = session?.accessToken;
    // Inject token into headers
    if (token) {
      args.headers = {
        ...(args.headers || {}),
        Authorization: `Bearer ${token}`,
      };
    }

    return rawBaseQuery(args, api, extraOptions);
  },

  tagTypes: ["Auth", "Plan"],
  endpoints: () => ({}),
});
