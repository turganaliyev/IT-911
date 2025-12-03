"use client"
import { Header } from "@/components/shared/header";
import { useState } from "react"
import { PostCard } from "../components/shared/postcard";
import Link from "next/link";
import articles from "@/components/ui/articles";
import { Footer } from "@/components/shared/footer";
export default function Home() {
  const [search, setSearch] = useState("")
  const posts = articles;
  const filterPosts = posts.filter((post) => post.title.toLowerCase().includes(search.toLowerCase()) || post.description.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex flex-col">
      <Header />
      <div className="relative flex flex-col items-center mt-16">
        <div className="flex flex-col gap-12 lg:w-[864px] md:[632px] ">

          {/* input */}
          <div className="flex flex-col gap-3 items-center">

            <div className="lg:w-full flex justify-between md:w-[632px]">
              <h2>Publicações</h2>
              <p>6 publicações</p>
            </div>

            <label htmlFor="" className="flex">
              <input
                type="text"
                placeholder="Buscar conteúdo"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-[#3a536b] lg:w-[864px] px-4 py-3 rounded-ee-md text-[#AFC2D4] placeholder:text-[#7B96B2] focus:border-[#3294F8] focus:ring-1 focus:ring-[#3294F8] outline-none md:w-[632px]"
              />
            </label>
          </div>

          {/* articles */}
          <div className="flex justify-center items-center">
            <div className="grid gap-8 lg:w-full items-center lg:grid-cols-2 md:w-[632px] md:grid-cols-1">
              {filterPosts.map((post) => (
                <Link className="flex justify-center" key={post.id} href={`/post/${post.id}`}>
                  <PostCard post={post} />
                </Link>
              ))}
            </div>
          </div>
          <div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
