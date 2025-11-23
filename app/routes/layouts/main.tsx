import React from 'react';
import { Outlet } from 'react-router';
// import type { Route } from '../about/+types';
import type { Route } from './+types/main';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Warmly Dev " },
    { name: "description", content: "Custom website development" },
  ];
}

const main = () => {
  return (
    <section className='max-w-6xl mx-auto px-6 my-8'>
        <Outlet />
    </section>
  )
}

export default main