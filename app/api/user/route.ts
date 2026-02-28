import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const { username,password,role } = await request.json();
    console.log(username,password,role);
    if (!username || !password || !role) {
    return NextResponse.json({ message: 'Invalid input' }, { status: 400 })
  }
    if (password !== 'password') {
    return NextResponse.json({ message: 'Wrong password' }, { status: 401 })
  }
    if(role !== 'admin' && role !== 'user'){
    return NextResponse.json({ message: 'Invalid role' }, { status: 400 })  
  }
  return NextResponse.json({ message: 'Login successful' }, { status: 200 })
}

