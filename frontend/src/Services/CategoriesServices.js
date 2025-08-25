import http from "./HttpServices";


export function getAllCategories() {
    return http.get("/category/list").then(({data})=>data.data);
};

export function addNewCategoryAPI(data,option) {
    return http.post("/category/add",data,option).then(({data})=>data.data);
} 

export function removeCategoryAPI(id,option) {
    return http.delete(`/category/remove/${id}`,option).then(({data})=>data.data);
} 