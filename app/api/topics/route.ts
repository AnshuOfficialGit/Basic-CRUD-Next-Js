import connectDB from "@/libs/database";
import Topic from "@/libs/models/Topic";
import { TopicType } from "@/libs/types";
import { NextResponse } from "next/server";


export async function POST(request: TopicType) {
    const body: TopicType = await request.json();
    await connectDB();
    await Topic.create({
        title: body.title,
        description: body.description
    });
    return NextResponse.json({
        status: 200,
        messages: "Topic created successfully!!"
    })
}

export async function GET() {
    await connectDB();
    const result = await Topic.find();
    return NextResponse.json({
        status: 200,
        messages: "Topic List fetched successfully",
        data: result,
    })
}

export async function DELETE(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    await connectDB();
    await Topic.findByIdAndDelete(id);
    return NextResponse.json({
        status: 201,
        messages: "Topic Delete!",
    })
}