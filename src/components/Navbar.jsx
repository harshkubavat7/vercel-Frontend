import { Menu, School } from "lucide-react";
import React, { useEffect } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";
import DarkMode from "../DarkMode";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { Link, useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "@/features/api/authApi";
import { toast } from "sonner";
import { useSelector } from "react-redux";
function Navbar() {
  const {user} = useSelector(store => store.auth);
  const [logoutUser,{data,isSuccess}] = useLogoutUserMutation();
  const navigate = useNavigate();
  const logoutHandler = async () => {
    await logoutUser();
  };

  useEffect(()=>{
    if(isSuccess){
      toast.success(data.message || "Logout Successfully");
      navigate("/login");
    }
  },[isSuccess]);
  // const role = "instructor";
  return (
    <div className=" h-16 dark:bg-[#020817] bg-white border-b dark:border-b-gray-800 border-b-gray-200 fixed top-0 left-0 right-0 duration-300 z-10">
      {/* Desktop */}
      <div className="max-w-7xl mx-auto hidden  md:flex items-center justify-between h-full ">
        <div className="flex items-center gap-2">
          <School size={"30"} />
          <Link to={"/"}>
            <h1 className="hidden md:block font-extrabold text-2xl">
            E-learning
          </h1>
          </Link>  
          
        </div>
        {/* user icon and dark mode icon */}
        <div className="flex items-center gap-5">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar>
                  <AvatarImage
                    src={user.photoUrl || "https://github.com/shadcn.png"}
                    alt="@shadcn"
                  />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="start">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem><Link to="/my-learning">My Learning</Link></DropdownMenuItem>
                  <DropdownMenuItem><Link to="/profile">Edit Profile</Link></DropdownMenuItem>
                  <DropdownMenuItem onClick={logoutHandler}>Logout</DropdownMenuItem>
                </DropdownMenuGroup>
                {/* {
                  user.role === "instructor" && (
                    <>
                      <DropdownMenuSeparator/>
                    <DropdownMenuItem>Dashboard</DropdownMenuItem>
                    </>
                  )
                } */}
                {user.role === "instructor" && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                  <Link to="/admin/course/">Create Course</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link to="admin/dashboard">Dashboard</Link>
                  </DropdownMenuItem>
                </>
              )}

                
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className=" flex items-center gap-2">
              <Button onClick={() => navigate("/login")}>Login</Button>
              <Button onClick={() => navigate("/signup")} variant="outline">Sign up</Button>
            </div>
          )}
          <DarkMode />
        </div>
      </div>
      {/* Mobile Device */}
      <div className="flex md:hidden items-center justify-between h-full px-4">
        <h1 className="font-extrabold text-2xl">E-learning</h1>
        <MobileNavbar />
      </div>
    </div>
  );
}

export default Navbar;

// const MobileNavbar = () => {
//   const role = "instructor";
//   return (
//     <Sheet>
//       <SheetTrigger asChild>
//         <Button
//           size={"icon"}
//           className={"rounded-full bg-gray-300 hover:bg-gray-400"}
//           variant="outline"
//         >
//           <Menu size={"30"} />
//         </Button>
//       </SheetTrigger>
//       <SheetContent className={"flex flex-col"}>
//         <SheetHeader
//           className={"flex flex-row items-center justify-between mt-10"}
//         >
//           <SheetTitle>E-learning</SheetTitle>
//           <DarkMode />
//         </SheetHeader>
//         <Separator />
//         <div className="flex flex-col gap-4">
//           <nav className="ml-5 flex flex-col space-y-4">
//             <span>My learning</span>
//             <span>Edit Profile</span>
//             <span>Logout</span>
//           </nav>
//           {role === "instructor" && (
//             <SheetFooter className={" flex flex-row items-center justify-between"}>
//               <Button type="submit" className={"w-full"}>
//                 Dashboard
//               </Button>
//             </SheetFooter>
//           )}
//         </div>
//       </SheetContent>
//     </Sheet>
//   );
// };

const MobileNavbar = () => {
  const role = "instructor";
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size={"icon"}
          className={"rounded-full bg-gray-300 hover:bg-gray-400"}
          variant="outline"
        >
          <Menu size={"30"} />
        </Button>
      </SheetTrigger>
      <SheetContent className={"flex flex-col"}>
        <SheetHeader className={"flex flex-row items-center justify-between mt-10"}>
          <SheetTitle>E-learning</SheetTitle>
          <DarkMode />
        </SheetHeader>
        <Separator />
        <div className="flex flex-col gap-4">
          <nav className="ml-5 flex flex-col space-y-4">
            <span>My learning</span>
            <span>Edit Profile</span>
            <span>Logout</span>
          </nav>
          {role === "instructor" && (
            <SheetFooter className={" flex flex-col gap-2"}>
              <Link to="/admin/course" className="w-full">
                <Button type="button" className="w-full">
                  Create Course
                </Button>
              </Link>
              <Link to="admin/dashboard" className="w-full">
                <Button type="button" className="w-full">
                  Dashboard
                </Button>
              </Link>
            </SheetFooter>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
