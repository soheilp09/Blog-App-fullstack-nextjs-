import { cookies } from "next/headers";
import setCookieOnRequest from "./setCookieOnRequest";
import { getAllUsers } from "Services/AuthServices";
import { getAllComments } from "Services/CommentServices";
import { getAllPostsAPI } from "Services/PostServices";

export async function ProfileData (){
    const cookiesStore = cookies();
    const options = setCookieOnRequest(cookiesStore);

    try {
    const data = await Promise.all([
        getAllUsers(options),
        getAllComments(options),
        getAllPostsAPI(),
       ]);

       const numberOfUsers = data[0].users.length ?? "0";
       const numberOfComments = data[1].commentsCount ?? "0";
       const numberOfPosts = data[2].posts.length ?? "0";
    
       return {numberOfUsers,numberOfComments,numberOfPosts}
       
       
    } catch (error) {
        console.log(error.response.data.message);
        throw new Error("خطا در بارگذاری اطلاعات");
    }
}