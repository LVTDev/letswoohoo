"use client";
import React, { useEffect, useState } from "react";
// import TypewriterText from "@/components/UI/TypewriterText";
import Image from "next/image";
import { groq } from "next-sanity";
import Link from "next/link";
// import urlForProyectos from "@/utils/urlFor";
import { clientLVT } from "@/sanity/lib/clientLVT";
import { urlForProyectos } from "@/sanity/lib/image";
// import ClientList from "@/components/UI/ClientsList";

const query = groq`
  *[_type=='proyectos']{
    ...,
  } | order(_createdAt desc)
`;

type Proyecto = {
  mainImage: { _type: string; alt: string };
  mainImages: [];
  slug: { _type: string; current: string };
  title: string;
  video: string;
};
const ProyectosPage = () => {
  const [proyectos, setProyectos] = useState<Proyecto[] | null>(null);
  useEffect(() => {
    clientLVT.fetch(query).then((data) => {
      setProyectos(data);
    });
  }, []);

  console.log(proyectos);
  return (
    <section>
      <div className="sm:bg-[url('/LVT_PagWeb_PortadaProyectos.png')] bg-contain sm:p-10 p-3 bg-no-repeat bg-right">
        <h1 className="text-black  italic font-extrabold md:text-[3rem] text-[2rem] mb-3">
          NUESTROS <br /> PROYECTOS
        </h1>
        {/* <div className="text-center border mt-8 py-2 px-3 rounded-full mb-5 md:w-3/4 font-bold text-[.8rem] sm:text-[1rem]">
          <TypewriterText
            words={[
              "Nos enorgullece lo que hacemos, por la conexión con la gente.",
            ]}
            typeS={30}
            cursor="|"
            full
          />
        </div> */}
      </div>
      {/* <ClientList /> */}
      <div className="p-4 ">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-10">
          <div className="grid gap-6">
            {proyectos && proyectos[0] &&
              proyectos.map((proyecto, i) => {
                if (i > 4) return;
                return (
                  <Link
                    key={i}
                    href={`/proyectos/${proyecto.slug.current}`}
                    className="relative group filter grayscale-0  transition-all duration-300 flex items-center justify-center group-hover:scale-105"
                  >
                    <Image
                      src={urlForProyectos(proyecto.mainImage).url()}
                      width={0}
                      height={0}
                      sizes="(min-width: 768px) 25vw, 50vw"
                      alt={`${proyecto.title}`}
                      className="w-full h-auto max-w-full rounded-lg filter grayscale-0 hover:grayscale transition-all duration-300"
                    />

                    <div className=" absolute left-0 top-0 w-full h-full opacity-0 group-hover:opacity-100  bg-[#ff5fc6] flex items-center justify-center transition-all duration-300 z-100">
                      <p className="opacity-0 group-hover:opacity-100 transition-all text-2xl font-bold text-center">
                        {proyecto.title}
                      </p>
                    </div>
                  </Link>
                );
              })}
          </div>

          <div className="grid gap-6">
            {proyectos && proyectos[5] &&
              proyectos.map((proyecto, i) => {
                if (i < 5) return;
                if (i > 9) return;
                return (
                  <Link
                    key={i}
                    href={`/proyectos/${proyecto.slug.current}`}
                    className="relative group filter grayscale-0  transition-all duration-300 flex items-center justify-center group-hover:scale-105"
                  >
                    <Image
                      src={urlForProyectos(proyecto.mainImage).url()}
                      width={0}
                      height={0}
                      sizes="(min-width: 768px) 25vw, 50vw"
                      alt={`${proyecto.title}`}
                      className="w-full h-auto max-w-full rounded-lg filter grayscale-0 hover:grayscale transition-all duration-300"
                    />

                    <div className=" absolute left-0 top-0 w-full h-full opacity-0 group-hover:opacity-100  bg-[#ff5fc6] flex items-center justify-center transition-all duration-300 z-100">
                      <p className="opacity-0 group-hover:opacity-100 transition-all text-2xl font-bold text-center">
                        {proyecto.title}
                      </p>
                    </div>
                  </Link>
                );
              })}
          </div>
          <div className="grid gap-6">
            {proyectos && proyectos[10] &&
              proyectos.map((proyecto, i) => {
                if (i < 10) return;
                if (i > 14) return;
                return (
                  <Link
                    key={i}
                    href={`/proyectos/${proyecto.slug.current}`}
                    className="relative group filter grayscale-0  transition-all duration-300 flex items-center justify-center group-hover:scale-105"
                  >
                    <Image
                      src={urlForProyectos(proyecto.mainImage).url()}
                      width={0}
                      height={0}
                      sizes="(min-width: 768px) 25vw, 50vw"
                      alt={`${proyecto.title}`}
                      className="w-full h-auto max-w-full rounded-lg filter grayscale-0 hover:grayscale transition-all duration-300"
                    />

                    <div className=" absolute left-0 top-0 w-full h-full opacity-0 group-hover:opacity-100  bg-[#ff5fc6] flex items-center justify-center transition-all duration-300 z-100">
                      <p className="opacity-0 group-hover:opacity-100 transition-all text-2xl font-bold text-center">
                        {proyecto.title}
                      </p>
                    </div>
                  </Link>
                );
              })}
          </div>
          <div className="grid gap-6">
            {proyectos && proyectos[15] &&
              proyectos.map((proyecto, i) => {
                if (i < 15) return;
                if (i > 19) return;
                return (
                  <Link
                    key={i}
                    href={`/proyectos/${proyecto.slug.current}`}
                    className="relative group filter grayscale-0  transition-all duration-300 flex items-center justify-center group-hover:scale-105"
                  >
                    <Image
                      src={urlForProyectos(proyecto.mainImage).url()}
                      width={0}
                      height={0}
                      sizes="(min-width: 768px) 25vw, 50vw"
                      alt={`${proyecto.title}`}
                      className="w-full h-auto max-w-full rounded-lg filter grayscale-0 hover:grayscale transition-all duration-300"
                    />

                    <div className=" absolute left-0 top-0 w-full h-full opacity-0 group-hover:opacity-100  bg-[#ff5fc6] flex items-center justify-center transition-all duration-300 z-100">
                      <p className="opacity-0 group-hover:opacity-100 transition-all text-2xl font-bold text-center">
                        {proyecto.title}
                      </p>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-8">
          {proyectos && proyectos[20] &&
            proyectos.map((proyecto, i) => {
              if (i < 20) return;

              return (
                <Link
                  key={i}
                  href={`/proyectos/${proyecto.slug.current}`}
                  className="relative group filter grayscale-0  transition-all duration-300 flex items-center justify-center group-hover:scale-105"
                >
                  <Image
                    src={urlForProyectos(proyecto.mainImage).url()}
                    width={0}
                    height={0}
                    sizes="(min-width: 640px) 25vw, 50vw"
                    alt={`${proyecto.title}`}
                    className="w-full h-auto max-w-full rounded-lg filter grayscale-0 hover:grayscale transition-all duration-300"
                  />

                  <div className=" absolute left-0 top-0 w-full h-full opacity-0 group-hover:opacity-100  bg-[#ff5fc6] flex items-center justify-center transition-all duration-300 z-100">
                    <p className="opacity-0 group-hover:opacity-100 transition-all text-2xl font-bold text-center">
                      {proyecto.title}
                    </p>
                  </div>
                </Link>
              );
            })}
        </div>
      </div>
    </section>
  );
};

export default ProyectosPage;