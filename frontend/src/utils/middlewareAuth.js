export async  function middlewareAuth(request){
       const accessToken = request.cookies.get("accessToken");
       const refreshToken = request.cookies.get("refreshToken");

     const res = await fetch(`http://localhost:5000/api/user/profile`,{
         method:"GET",
         credentials:"include",
         headers:{
            Cookie:`${accessToken?.name}=${accessToken?.value}; ${refreshToken?.name}=${refreshToken?.value}`
         },
       });
       const {data} = await res.json();
       const {user} = data || {};
       return user;
}