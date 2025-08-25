import http from "./HttpServices";


export function signUpAPI(data){
    return http.post("/user/signup",data).then(({data})=>data.data)
};

export function signInAPI(data){
    return http.post("/user/signin",data).then(({data})=>data.data)
};

export function getUser(){
    return http.get("/user/profile").then(({data})=>data.data)
};

export function getAllUsers(options){
    return http.get("/user/list",options).then(({data})=>data.data)
};

export function logoutAPI() {
  return http.post(`/user/logout`);
}