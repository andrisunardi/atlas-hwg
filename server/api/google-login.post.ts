import axios from "axios"
import { OAuth2Client } from "google-auth-library"

const config = useRuntimeConfig()

export default defineEventHandler(async (event) => {
  const { access_token } = await readBody(event)

  // const client = new OAuth2Client(config.googleClientId)
  // const ticket = await client.verifyIdToken({
  //   idToken: access_token,
  //   audience: config.googleClientId, // Specify the CLIENT_ID of the app that accesses the backend
  //   // Or, if multiple clients access the backend:
  //   //[CLIENT_ID_1, CLIENT_ID_2, CLIENT_ID_3]
  // })

  // const payload = ticket.getPayload()

  const userResponse = await axios.get(
    "https://www.googleapis.com/oauth2/v3/userinfo",
    {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    }
  )

  // https://www.googleapis.com/auth/user

  // const user = await verify(access_token).catch(console.error)

  return userResponse.data
})

// async function verify(token: string) {
//   const ticket = await client.verifyIdToken({
//     idToken: token,
//     audience: config.googleClientId, // Specify the CLIENT_ID of the app that accesses the backend
//     // Or, if multiple clients access the backend:
//     //[CLIENT_ID_1, CLIENT_ID_2, CLIENT_ID_3]
//   })
//   const payload = ticket.getPayload()

//   return payload
//   //   const userid = payload["sub"]
//   // If the request specified a Google Workspace domain:
//   // const domain = payload['hd'];
// }
