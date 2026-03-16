import { tagTypes } from "../tagTypes";
import { baseApi } from "./baseApi";

interface Filter {
  page?: number;
  limit?: number;
  search?: string;
}
interface Response {
  data: any | void;
}
export const adminApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getFaqs: build.query<Response, any>({
      query: (params) => ({
        url: `/fandq/all`,
        method: "GET",
        params,
      }),
      // providesTags: [tagTypes.faq],
    }),
    addFaqs: build.mutation<Response, any>({
      query: (body) => ({
        url: `/fandq`,
        method: "POST",
        body,
      }),
      // invalidatesTags: [tagTypes.faq],
    }),
    updateFaq: build.mutation<Response, any>({
      query: ({ id, data }) => ({
        url: `/fandq/${id}`,
        method: "PUT",
        body: data,
      }),
      // invalidatesTags: [tagTypes.faq],
    }),

    deleteFaq: build.mutation<Response, any>({
      query: (id) => ({
        url: `/fandq/${id}`,
        method: "DELETE",
      }),
      // invalidatesTags: [tagTypes.faq],
    }),
    ///////////Users/////////
    usersList: build.query<Response, any>({
      query: (params) => ({
        url: `/admin/accepted-user-list`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.users],
    }),
    usersUnApproveList: build.query<Response, any>({
      query: (params) => ({
        url: `/admin/requested-user-list`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.users],
    }),

    userBlockUnBlock: build.mutation<Response, any>({
      query: (id) => ({
        url: `/admin/block/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.users],
    }),
    userAccept: build.mutation<Response, any>({
      query: (id) => ({
        url: `/admin/accept-user-request/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.users],
    }),
    userReject: build.mutation<Response, any>({
      query: (id) => ({
        url: `/admin/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.users],
    }),
    ///////////Raffle/Room//////////

    roomsPendingList: build.query<Response, any>({
      query: (params) => ({
        url: `/admin/admin-fetch-pending-raffle`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.rooms],
    }),
    roomApprove: build.mutation<Response, any>({
      query: (id) => ({
        url: `/admin/approve-pending-raffle/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.rooms],
    }),
    roomReject: build.mutation<Response, any>({
      query: (id) => ({
        url: `/admin/reject-pending-raffle/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.rooms],
    }),

    roomsSystemList: build.query<Response, any>({
      query: (params) => ({
        url: `/admin/admin-fetch-system-raffle-with-details`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.rooms],
    }),
    roomsCommunityList: build.query<Response, any>({
      query: (params) => ({
        url: `/admin/admin-fetch-community-raffle-with-details`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.rooms],
    }),

    //////////// Earnings////////////////
    earningsList: build.query<Response, any>({
      query: (data) => ({
        url: `/transaction/admin-earning/${data.type}`,
        method: "GET",
        params: data.params,
      }),
      // providesTags: [tagTypes.rooms],
    }),
    /////Subscriptions

    subscriptionList: build.query<Response, any>({
      query: (params) => ({
        url: `/transaction/subscription-plan`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.subscription],
    }),

    subscriptionUpdate: build.mutation<Response, any>({
      query: ({ id, data }) => {
        return {
          url: `/transaction/upsert-subscription/${id}`,
          method: "PUT",
          body: data,
        };
      },
      invalidatesTags: [tagTypes.subscription],
    }),
    ////Overview
    countAll: build.query<Response, any>({
      query: (params) => ({
        url: `/admin/dashboard-overview`,
        method: "GET",
        params,
      }),
      // providesTags: [tagTypes.subscription],
    }),
    earningAll: build.query<Response, any>({
      query: (params) => ({
        url: `/admin/earning-by-year`,
        method: "GET",
        params,
      }),
      // providesTags: [tagTypes.subscription],
    }),
    ///Complaints
    complaintAll: build.query<Response, any>({
      query: (params) => ({
        url: `/complaint/complaint-list`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.complaint],
    }),
    complainSendMail: build.mutation<Response, any>({
      query: (body) => ({
        url: `/complaint/send-complaint-mail`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.complaint],
    }),
    complainStatusUpdate: build.mutation<Response, any>({
      query: ({ id, status }) => {
        return {
          url: `/complaint/${id}/status`,
          method: "PATCH",
          body: status,
        };
      },
      invalidatesTags: [tagTypes.complaint],
    }),
    // end
  }),
});

export const {
  useGetFaqsQuery,
  useAddFaqsMutation,
  useUpdateFaqMutation,
  useDeleteFaqMutation,

  ///////Users
  useUsersListQuery,
  useUsersUnApproveListQuery,
  useUserAcceptMutation,
  useUserRejectMutation,
  useUserBlockUnBlockMutation,
  ///Rooms
  useRoomsPendingListQuery,
  useRoomsSystemListQuery,
  useRoomsCommunityListQuery,
  useRoomApproveMutation,
  useRoomRejectMutation,
  //Earning list
  useEarningsListQuery,
  //Subscriptions
  useSubscriptionListQuery,
  useSubscriptionUpdateMutation,
  ///Count
  useCountAllQuery,
  useEarningAllQuery,
  //Complaints
  useComplaintAllQuery,
  useComplainSendMailMutation,
  useComplainStatusUpdateMutation,
} = adminApi;
