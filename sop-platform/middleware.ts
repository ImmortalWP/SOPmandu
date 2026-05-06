import { withAuth } from "next-auth/middleware";

export default withAuth({
  callbacks: {
    authorized: ({ req, token }) => {
      // Return true if the user is logged in
      return !!token;
    },
  },
});

export const config = {
  matcher: ["/dashboard/:path*"],
};
