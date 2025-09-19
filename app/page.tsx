"use client";
import Header from "@/component/Header";
import TopicService from "@/libs/services/topic/topic.services";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { FaRegTrashCan } from "react-icons/fa6";

export default function Home() {
  const [topics, setTopics] = useState<any[]>([]);

  const fetchTopic = async () => {
    try {
      const response = await TopicService.listTopics();
      console.log(response);
      setTopics(response?.data?.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this topic?")) return;
    try {
      await TopicService.deleteTopic(id);
      fetchTopic();
    } catch (error) {
      console.log("Delete failed:", error);
    }
  };

  useEffect(() => {
    fetchTopic();
  }, []);

  return (
    <>
      <Header text="Welcome to the Next Js basic CRUD" button />
      <div className="space-y-3">
        {topics.map((item, index) => (
          <div
            key={item._id || index}
            className="p-4 bg-amber-50 rounded-md shadow mt-3"
          >
            <div className="flex justify-between">
              <div>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-sm mt-2 text-gray-600">{item.description}</p>
              </div>
              <div className="flex flex-col items-end">
                <button
                  onClick={() => handleDelete(item._id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <FaRegTrashCan />
                </button>
                <Link
                  href={`/editTopic/${item._id}`}
                  className="mt-3 text-blue-600 hover:text-blue-800"
                >
                  <FaRegEdit />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
