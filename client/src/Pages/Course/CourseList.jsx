import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCourses } from "../../Redux/Slices/CourseSlice";
import CourseCard from "../../Components/CourseCard";
import Layout from "../../Layout/Layout";
import { useNavigate } from "react-router-dom";

export default function CourseList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { coursesData } = useSelector((state) => state.course);
  const { data } = useSelector((state) => state.auth);

  async function fetchCourses() {
    await dispatch(getAllCourses());
  }

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <Layout>
      <section className="flex flex-col gap-14 md:py-6 py-5 md:px-20 px-3 min-h-screen">
        <h1 className="md:text-4xl text-2xl w-fit text-blue-600 dark:text-white font-inter font-[500] after:content-[' '] relative after:absolute after:-bottom-3.5 after:left-0 after:h-1.5 after:w-[60%] after:rounded-full after:bg-yellow-400 dark:after:bg-yellow-600">
          Explore the courses made by{" "}
          <span className="font-[600] font-lato text-yellow-500">
            Industry experts
          </span>
        </h1>
    <div className="flex justify-center mt-6">

  {data?.subscription?.status === "active" ? (

    <p className="text-green-500 font-bold text-lg">
      ✔ You have full access to all courses
    </p>

  ) : (

    <button
      onClick={() => navigate("/checkout")}
      className="bg-orange-500 text-white px-6 py-3 rounded-md font-bold hover:bg-orange-600 transition"
    >
      Subscribe to unlock all courses
    </button>

  )}

</div>
        {/* course container */}
        <div className="flex gap-12 md:justify-start justify-center flex-wrap">
          {coursesData?.map((element) => {
            return <CourseCard key={element._id} data={element} />;
          })}
        </div>
      </section>
    </Layout>
  );
}
