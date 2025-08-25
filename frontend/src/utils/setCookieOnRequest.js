export default function setCookieOnRequest(cookies) {
    const refreshToken = cookies.get("refreshToken");
    const accessToken = cookies.get("accessToken");

    const options  = {
         method:"GET",
         credentials:"include",
         headers:{
            Cookie:`${accessToken?.name}=${accessToken?.value}; ${refreshToken?.name}=${refreshToken?.value}`
         },
       };
       return options;
    
}