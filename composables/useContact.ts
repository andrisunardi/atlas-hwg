interface DisplaySubject {
  id: number
  name: string
}

interface SubmitData {
  outlet_id: number
  name: string
  phone: string
  email: string
  contact_subject_id: number
  message: string
}

interface SubscribeData {
  outlet_id: number
  email: string
}

export const useContact = defineStore("contact", {
  state: () => ({
    subjectList: <DisplaySubject[]>[],
  }),
  actions: {
    async getSubject(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/contact/subject",
          params: { outlet_id },
        })

        if (data) {
          this.subjectList = data.map((item: any) => {
            return {
              id: item.id,
              name: item.name,
            }
          })
        }

        // return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async handleSubmit(postData: SubmitData) {
      const nuxtApp = useNuxtApp()
      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/contact/create",
          params: postData,
        })

        return data
      } catch (error: any) {
        const { name, phone, email, contact_subject_id } = error.response.data

        const listError = [
          ...(name || []),
          ...(phone || []),
          ...(email || []),
          ...(contact_subject_id || []),
        ]

        if (listError.length > 0) {
          nuxtApp?.$toast["error"](
            `<b>OOPS! SOMETHING WENT WRONG.</b>\n${listError[0]}`
          )
          return
        }
        api.handleError(error)
      }
    },
    async handleNewsLetter(params: SubscribeData) {
      const api = useApi()
      const nuxtApp = useNuxtApp()

      try {
        const { data } = await api.post({
          url: "/api/v1/newsletter/create",
          params,
        })

        return data
      } catch (error: any) {
        const { outlet_id, email, data } = error.response.data

        const listError = [...(email || []), ...(outlet_id || [])]
        const getError = listError[0] || data?.message

        if (listError.length > 0) {
          nuxtApp?.$toast["error"](
            `<b>OOPS! SOMETHING WENT WRONG.</b>\n${listError[0]}`
          )
          return
        }
        api.handleError(error)
      }
    },
    async getInstagramPost(isSuperClub: boolean) {
      const config = useRuntimeConfig()
      const publicEnv = config.public

      let instagramAccessToken = isSuperClub
        ? publicEnv.superClubInstagramToken
        : publicEnv.beachClubInstagramToken
      let clientId = isSuperClub
        ? publicEnv.superClubAppClientId
        : publicEnv.beachClubAppClientId
      let clientSecret = isSuperClub
        ? publicEnv.superClubAppClientSecret
        : publicEnv.beachClubAppClientSecret

      const fields = "media_type,media_url,thumbnail_url,permalink"
      const instagramUrl = `https://graph.instagram.com/me/media`

      // Function to refresh the access token
      const refreshAccessToken = async (
        currentAccessToken: string
      ): Promise<string | null> => {
        try {
          const response: any = await useFetch(
            `https://graph.instagram.com/refresh_access_token`,
            {
              method: "GET",
              params: {
                grant_type: "ig_refresh_token",
                access_token: currentAccessToken,
                client_id: clientId, // Include client ID
                client_secret: clientSecret, // Include client secret
              },
            }
          )
          const accessToken = response.data.value.access_token
          if (accessToken) {
            console.log("Token refreshed successfully:", accessToken)
            return accessToken // Return the new access token
          } else {
            console.error("Failed to refresh token. Response:", response.data)
            return null // Return null if refresh fails
          }
        } catch (error) {
          console.error("Error refreshing token:", error)
          return null // Return null if an error occurs
        }
      }

      // Fetch media data
      let { data, error } = await useFetch<any>(instagramUrl, {
        method: "GET",
        params: {
          fields,
          access_token: instagramAccessToken,
          client_id: clientId, // Include client ID
          client_secret: clientSecret, // Include client secret
        },
      })

      // Check if there was an error in the response
      if (error.value) {
        if (
          error.value.message.includes("Error validating access token") ||
          error.value.message
        ) {
          console.error("Access token has expired or is invalid.")

          // Attempt to refresh the token
          const newAccessToken = await refreshAccessToken(instagramAccessToken)

          if (newAccessToken) {
            instagramAccessToken = newAccessToken

            // Override data and error above
            ;({ data, error } = await useFetch<any>(instagramUrl, {
              params: {
                fields,
                access_token: instagramAccessToken,
              },
            }))

            // Check for errors again after retrying
            if (error.value) {
              console.error(
                "Failed to fetch media after token refresh:",
                error.value.message
              )
              return [] // Return an empty array if fetching fails
            }
          } else {
            console.error(
              "Failed to refresh access token. Please log in again."
            )
            return [] // Return an empty array if re-authentication is needed
          }
        } else {
          console.error(
            "An error occurred while fetching media:",
            error.value.message
          )
          return [] // Return an empty array if there's a different error
        }
      }

      // If no error, process the media URLs
      const mediaUrls = computed(() => {
        return (
          data.value?.data?.slice(0, 4).map((post: any) => {
            // Check the media_type and return the appropriate URL
            if (post.media_type === "VIDEO") {
              return { reel: post.thumbnail_url, permalink: post.permalink } // Return thumbnail_url for videos
            } else {
              return { reel: post.media_url, permalink: post.permalink } // Return media_url for other types
            }
          }) || []
        )
      })

      return mediaUrls.value // Return the array of media URLs
    },
    // async refreshAccessToken(
    //   currentAccessToken: string
    // ): Promise<string | null> {
    //   const config = useRuntimeConfig()

    //   let clientId = config.public.beachClubAppClientId
    //   let clientSecret = config.public.beachClubAppClientSecret

    //   try {
    //     const response: any = await useFetch(
    //       `https://graph.instagram.com/refresh_access_token`,
    //       {
    //         method: "GET",
    //         params: {
    //           grant_type: "ig_refresh_token",
    //           access_token: currentAccessToken,
    //           client_id: clientId, // Include client ID
    //           client_secret: clientSecret, // Include client secret
    //         },
    //       }
    //     )
    //     const accessToken = response.data.value.access_token
    //     if (accessToken) {
    //       console.log("Token refreshed successfully:", accessToken)
    //       return accessToken // Return the new access token
    //     } else {
    //       console.error("Failed to refresh token. Response:", response.data)
    //       return null // Return null if refresh fails
    //     }
    //   } catch (error) {
    //     console.error("Error refreshing token:", error)
    //     return null // Return null if an error occurs
    //   }
    // },
  },
})
