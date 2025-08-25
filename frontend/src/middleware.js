import { middlewareAuth } from "@utils/middlewareAuth";
import { NextResponse } from "next/server"


export async function middleware(request) {
    const url = request.url;
    const pathName = request.nextUrl.pathname;

  if (pathName.startsWith('/profile')) {
   const user = await middlewareAuth(request)
       if(!user){
           return NextResponse.redirect(new URL('/signup', request.url))
       }
        
  };
  if (pathName.startsWith("/signin") || pathName.startsWith("/signup")){
     const user = await middlewareAuth(request)
       if(user){
         return NextResponse.redirect(new URL('/blogs', request.url))
       }

  }

}
 

export const config = {
   matcher: ['/profile/:path*','/signin','/signup'],
}