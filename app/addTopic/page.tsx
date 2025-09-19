"use client";
import Header from "@/component/Header";
import TopicService from "@/libs/services/topic/topic.services";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";

import * as Yup from "yup";
export default function AddTopic() {
  const router = useRouter();
  const initialValues = {
    title: "",
    description: "",
  };
  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required!"),
    description: Yup.string().required("description is required!"),
  });
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
   async onSubmit(values, { resetForm }) {
      try {
        
        const response = await TopicService.addTopics(values);
        console.log(response);
        resetForm();
        router.push("/");
      } catch (error) {
        console.error("❌ Add Topic Failed:", error);
      }
    },
  });
  return (
    <>
      <Header text="Add Topic" button={false} />
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-black">
            Add Topic
          </h2>
        </div>
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={formik.handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm/6 font-medium text-black-100">
                Topic
              </label>
              <div className="mt-2">
                <input
                  id="title"
                  type="text"
                  name="title"
                  onChange={formik.handleChange}
                  value={formik.values.title}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-black/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm/6 font-medium text-black-100">
                  Description
                </label>
              </div>
              <div className="mt-2">
                <textarea
                  id="description"
                  name="description"
                  onChange={formik.handleChange}
                  value={formik.values.description}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                ></textarea>
              </div>
            </div>
            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Add Topic
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
