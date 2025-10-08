import { $api } from '../../../../services/api'

export const signInApi = $api.injectEndpoints({
	endpoints: (build) => ({
		loginUser: build.mutation({
			query: (body) => ({
				url: '/users/login/',
				method: 'POST',
				body,
			}),
		}),
	}),
})
export const { useLoginUserMutation } = signInApi
