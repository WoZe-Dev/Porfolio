import { withAuth } from "next-auth/middleware"
import { LOGIN_PAGE } from "@/lib/login"

export default withAuth({
  // La page de connexion est la seule accessible sans session
  pages: { signIn: LOGIN_PAGE },
  callbacks: {
    authorized: ({ token }) => !!token && token.role === 'admin'
  }
})

export const config = {
  matcher: ["/connexions/:path*"]
}
