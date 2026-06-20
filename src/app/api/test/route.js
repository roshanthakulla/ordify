import { dbConnect } from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET() {
   try {
     await dbConnect()
     return NextResponse.json({
        success : true,
        message: "Data base connnect successfully......."
     },{status: 200})
   } catch (error) {
    console.error("Connection Error from data base",error)
       return NextResponse.json({
        success : false,
        error: ("Data base not connnect.......", error.message),
        
     },{status: 500})
   } 
}