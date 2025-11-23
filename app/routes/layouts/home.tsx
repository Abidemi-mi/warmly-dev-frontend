import React from "react";
import { Outlet } from "react-router";
import Hero from "~/components/Hero";
import type { Route } from "../home/+types";

const HomeLayout = () => {
  return (
    <>
     <Hero name = 'Abidemi'/>
    <section className="max-w-6xl mx-auto px-6 my-8 ">
      <Outlet />
    </section>
    </>
  );
};

export default HomeLayout;
