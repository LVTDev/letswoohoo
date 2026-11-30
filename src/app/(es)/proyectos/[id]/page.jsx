// import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";
import { clientLVT } from "@/sanity/lib/clientLVT";
import { urlForProyectos } from "@/sanity/lib/image";
import ProjectVideo from "@/components/General UI/ProjectVideo.tsx";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftCircle } from "react-feather";
// import ClientList from "@/components/UI/ClientsList";

async function ProyectosPage({ params }) {
  const query = groq`
  *[_type=='proyectos' && slug.current == $slug][0]{
      ...,
  }
  `;
  const { id } = await params;

  const proyecto = await clientLVT.fetch(query, { slug: id });

  // if (!proyecto) return;

  return (
    <div className="mb-10 pt-5 pl-8">
      <div className="mb-10">
        <Link
          href={"/proyectos"}
          className="flex items-center uppercase font-bold"
        >
          <div className="mr-5">
            <ArrowLeftCircle />
          </div>
          Todos Los Proyectos
        </Link>
      </div>
      <div className="lg:flex justify-between  gap-[40px] overflow-hidden w-full mb-7">
        <div className="w-1/2 pl-8 mb-4 md:mb-0">
          <div className=" image-container max-w-[200px] mx-auto">
            <Image
              src={urlForProyectos(proyecto.mainImage).url()}
              fill
              alt={`${proyecto.title} project image`}
              className="image"
            />
          </div>
        </div>
        <div className="border-white border-2 border-r-0 rounded-l-3xl pl-5 py-7 lg:my-auto pr-20 lg:w-1/2">
          <p className="font-bold uppercase mb-4 text-3xl">{proyecto.title}</p>
          <p className="text-[.9rem]">{proyecto.description}</p>
        </div>
      </div>
      <div className="w-3/4 mx-auto">
        {proyecto.video && (
          <ProjectVideo src={proyecto.video} />
          // <video loop autoPlay controls className="mx-auto">
          //   <source src={proyecto.video} />
          // </video>
        )}
      </div>

      <div className="grid grid-cols-2">
        {proyecto.mainImages?.length > 0 &&
          proyecto.mainImages.map((imagee, i) => (
            <div key={i} className="image-container max-w-[600px] mx-auto mt-5">
              <Image
                src={urlForProyectos(imagee).url()}
                fill
                alt={`${proyecto.title} image`}
                className="image"
              />
            </div>
          ))}
      </div>
      <div className="grid grid-cols-2">
        {proyecto.secondaryImages?.length > 0 &&
          proyecto.secondaryImages.map((imagee, i) => (
            <div key={i} className="image-container max-w-[600px] mx-auto mt-5">
              <Image
                src={urlForProyectos(imagee).url()}
                fill
                alt={`${proyecto.title} project image`}
                className="image"
              />
            </div>
          ))}
      </div>
      {/* <ClientList /> */}
    </div>
  );
}

export default ProyectosPage;

export const revalidate = 60;

export async function generateStaticParams() {
  const query = groq`
    *[_type=='proyectos']
    {
        slug
    }
    `;
  const slugs = await clientLVT.fetch(query);
  const slugRoutes = slugs.map((s) => s.slug.current);

  return slugRoutes.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }) {
  const query = groq`
  *[_type=='proyectos' && slug.current == $slug][0]{
      ...,
  }
  `;
  const {id} = await params;

  const proyecto = await clientLVT.fetch(query, { slug:id });
  return {
    title: proyecto ? `Project: ${proyecto.title}` : "Project not found",
  };
}
