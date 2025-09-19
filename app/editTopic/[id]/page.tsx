"use client";
import Header from "@/component/Header";
import TopicService from "@/libs/services/topic/topic.services";
import { useFormik } from "formik";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import * as Yup from "yup";

export default function EditTopic() {
  const router = useRouter();
  const params = useParams(); // get route params
  const id = params?.id as string; // /edit/[id]

  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required!"),
      description: Yup.string().required("Description is required!"),
    }),
    enableReinitialize: true, // important: allows values to reset when fetched
    async onSubmit(values) {
      try {
        await TopicService.updateTopic(id, values);
        router.push("/");
      } catch (error) {
        console.error("❌ Update failed:", error);
      }
    },
  });

  // Fetch topic data by ID
  useEffect(() => {
    const fetchTopic = async () => {
      try {
        const response = await TopicService.singleTopic(id);

        formik.setValues({
          title: response.data?.data?.title || "",
          description: response.data?.data?.description || "",
        });
      } catch (error) {
        console.error("❌ Failed to load topic:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTopic();
  }, [id]);

  if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <>
      <Header text="Edit Topic" button={false} />

      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-black">
            Edit Topic
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={formik.handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium">Topic</label>
              <input
                id="title"
                type="text"
                name="title"
                onChange={formik.handleChange}
                value={formik.values.title}
                className="mt-2 block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline outline-1 outline-gray-300 focus:outline-indigo-500 sm:text-sm"
              />
              {formik.errors.title && formik.touched.title && (
                <p className="text-red-600 text-sm">{formik.errors.title}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium">Description</label>
              <textarea
                id="description"
                name="description"
                onChange={formik.handleChange}
                value={formik.values.description}
                className="mt-2 block w-full rounded-md bg-white px-3 py-1.5 text-base text-black outline outline-1 outline-gray-300 focus:outline-indigo-600 sm:text-sm"
              />
              {formik.errors.description && formik.touched.description && (
                <p className="text-red-600 text-sm">
                  {formik.errors.description}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
            >
              Update Topic
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
