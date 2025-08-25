import Button from "@ui/Button";
import Link from "next/link";


export const metadata = {
  title:"خانه | بلاگ اپ"
} 

export default function Home() {

  
  return (
    <>
<div className="flex flex-col w-2/6 items-center">
     <h1 className="font-bold text-4xl mt-8 mb-12">اپلیکیشن مدیریت بلاگ</h1>
     <p>جایی که قراره بتونی یه اپلیکیشن رو مدیریت کنی ! </p> 
     <br />
     <p>بتونی بلاگ بسازی - کامنت بگذاری - و در پنلت همه اتفاق هارو رصد کنی !</p>
</div>
<div className=" flex mt-8 gap-x-4">
  <Link href={"/profile"}><Button title={"مدیریت بلاگ ها"}/></Link>
  <Link href={"/blogs"}><Button title={"مطالعه بلاگ ها"}/></Link>
</div>
  </>   
      
  );
}
