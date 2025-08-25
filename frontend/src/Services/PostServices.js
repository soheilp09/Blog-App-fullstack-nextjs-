import http from "./HttpServices";

export function getAllPostsAPI(queries,option) {
    return http.get(`/post/list?${queries}`,option).then(({data})=>data.data);
};

export function getPostBySlug(PostSlug){
    return http.get(`/post/slug/${PostSlug}`).then(({data})=>data.data);
};

export function likePostAPI(id){
    return http.post(`/post/like/${id}`).then(({data})=>data.data);
};


export function getPostsByCategoryAPI(categorySlug,option) {
        return http.get(`/post/list?categorySlug=${categorySlug}`,option).then(({data})=>data.data);
}

export function addNewPostAPI(data){
    return http.post("/post/create",data).then(({data})=>data.data);
}

export function getPostById(id) {
  return http.get(`/post/${id}`).then(({data})=>data.data);
}

export function editPostAPI({id,data}) {
    return http.patch(`/post/update/${id}`,data).then(({data})=>data.data);
}

export function removePostAPI(id) {
    return http.delete(`/post/remove/${id}`).then(({data})=>data.data);
}

