import vazirFont from "constants/localFonts";
import "../styles/globals.css";
import {  Toaster } from "react-hot-toast";
import AuthProvider from "Context/AuthContext";
import ReactQueryProvider from "./ReactQueryProvider";




export const metadata = {
  title: {
    template: "%s | بلاگ اپ",
    default:"بلاگ اپ "
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazirFont.variable} font-sans`}>
     <div className='flex justify-center items-center flex-col'>
      <ReactQueryProvider>
      <AuthProvider>
     <Toaster />
        {children}
        </AuthProvider>
        </ReactQueryProvider>
     </div>
  
            
      </body>
    </html>
  );        
}
