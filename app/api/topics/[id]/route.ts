import connectDB from "@/libs/database";
import Topic from "@/libs/models/Topic";
import { TopicType } from "@/libs/types";
import { NextResponse } from "next/server";

export async function PUT(request: TopicType, { params }: { params: { id: string } }) {
    const { id } = params;
    const body: TopicType = await request.json();
    const { title, description } = body;
    await connectDB();
    await Topic.findByIdAndUpdate(id, { title, description });
    return NextResponse.json({
        status: 200,
        message: "Topic updated successfully!!"
    });
}

export async function GET(request: Request, { params }: { params: { id: string } }) {
    const { id } = params;
    console.log(id)

    await connectDB();
    const result = await Topic.findOne({ _id: id });
    return NextResponse.json({
        status: 200,
        message: "Topic details fetched successfully!!",
        data: result
    });
}

