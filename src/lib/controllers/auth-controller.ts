// import { getOrCreateDeviceId } from "@/src/utils/generate";
// import { AuthService } from "../services/auth-service";
// import NextAuth, { NextAuthOptions } from 'next-auth';
// import CredentialsProvider from 'next-auth/providers/credentials';
// const authService = new AuthService();


// export const authOptions: NextAuthOptions = {
//   providers: [
//     CredentialsProvider({
//       name: 'Credentials',
//       credentials: {
//         email: { label: 'Email', type: 'email' },
//         password: { label: 'Password', type: 'password' },
//       },
//       async authorize(credentials) {
//         if (!credentials?.email || !credentials?.password) {
//           throw new Error('Email and password are required');
//         }

//         try {
//           const deviceId =  getOrCreateDeviceId(); 
//           const response = await authService.login(
//             {
//               email: credentials.email,
//               password: credentials.password,
//             },
//             deviceId
//           );

//           if (response.status === 'success') {
//             const { user, access_token, refresh_token } = response.payload.data;
//             return {
//               id: user.user_id.toString(),
//               email: user.email,
//               name: user.display_name,
//               accessToken: access_token,
//               refreshToken: refresh_token,
//               user, // Include full user data
//             };
//           }

//           throw new Error('Login failed');
//         } catch (error: any) {
//           const status = error.status || 500;
//           const errors = error.errors || [];
//           let message = error.message || 'An error occurred';

//           // Map specific API errors to user-friendly messages
//           if (status === 400 && errors.some((e: any) => e.message.includes('Invalid request format'))) {
//             message = 'Invalid request format';
//           } else if (status === 422 && errors.some((e: any) => e.field === 'X-Device-ID')) {
//             message = 'Device ID is required';
//           } else if (status === 400 && errors.some((e: any) => e.message.includes('Invalid platform'))) {
//             message = 'Invalid platform';
//           } else if (status === 401 && errors.some((e: any) => e.message.includes('invalid email or password'))) {
//             message = 'Invalid email or password';
//           } else if (status === 100 && errors.some((e: any) => e.message.includes('new otp Already sended'))) {
//             message = 'Please verify your email with the OTP sent';
//           } else if (status === 403 && errors.some((e: any) => e.message.includes('account not activated'))) {
//             message = 'Account not activated, please verify your email';
//           } else if (status === 403 && errors.some((e: any) => e.message.includes('account is banned'))) {
//             message = 'Account is banned';
//           } else if (status === 500) {
//             message = 'Server error, please try again later';
//           }

//           return null
//         }
//       },
//     }),
//   ],
//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.accessToken = user.accessToken;
//         token.refreshToken = user.refreshToken;
//         token.id = user.id;
//         token.user = user.user; // Include full user data
//       }
//       return token;
//     },
//     async session({ session, token }) {
//       session.user = {
//         ...session.user,
//         id: token.id,
//         ...token.user, // Spread all user data
//       };
//       session.accessToken = token.accessToken;
//       session.refreshToken = token.refreshToken;
//       return session;
//     },
//   },
//   session: {
//     strategy: 'jwt',
//   },
//   secret: process.env.NEXTAUTH_SECRET,
//   pages: {
//     signIn: '/login',
//     signOut: '/logout',
//     error: '/login', // Redirect errors to login page
//   },
// };

// export default NextAuth(authOptions);