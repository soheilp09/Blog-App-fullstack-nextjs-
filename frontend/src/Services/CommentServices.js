import http from "./HttpServices";

export function AddNewCommentAPI(data) {
    return http.post("/comment/add",data).then(({data})=>data.data);
}

export function AnswerCommentAPI(data) {
    return http.post("/comment/add",data).then(({data})=>data.data);
}

export function getAllComments(option = {}) {
    return http.get("/comment/list",option).then(({data})=>data.data);
}

export function editCommentsAPI({id,data},option = {}) {
    return http.patch(`/comment/update/${id}`,data,option).then(({data})=>data.data);
}

export function removeCommentsAPI(id,option = {}) {
    return http.delete(`/comment/remove/${id}`,option).then(({data})=>data.data);
}