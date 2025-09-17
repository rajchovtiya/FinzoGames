'use client';
import { blogsDT } from "@/data/BlogDetail";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { IoGameController } from "react-icons/io5";

const BlogDetail = () => {
    const { slug } = useParams();
    const router = useRouter();
    const blog = blogsDT.find(b => b.slug === slug);

    if (!blog) return (
        <div className="p-5 text-white text-center min-h-[100vh] flex items-center justify-center">
            Blog not found!
        </div>
    );

    const blogHTML = `
        <h1 class="text-2xl sm:text-4xl font-bold mb-4 text-white">${blog.title}</h1>
        <p class="mb-6 text-[#A8D0E6] text-lg">${blog.overview}</p>
        ${blog.sections.map(section => `
            <h2 class="text-xl md:text-2xl font-semibold mt-6 mb-3 text-white">${section.title}</h2>
            ${section.content ? `<p class="mb-4 text-[#A8D0E6]">${section.content}</p>` : ''}
            ${section.points ? `<ul class="list-disc list-inside mb-6 text-[#A8D0E6]">${section.points.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
            ${section.content2 ? `<p class="mb-4 text-[#A8D0E6]">${section.content2}</p>` : ''}
        `).join('')}
    `;

    return (
        <div className="padding text-white max-w-5xl mx-auto py-10">
            <button
                onClick={() => router.back()}
                className="flex items-center gap-2 mb-8 px-5 py-2 rounded-xl bg-[#00273D] hover:bg-[#004060] transition-colors font-semibold cursor-pointer"
            >
                ← Back
            </button>

            <div className="overflow-hi rounded-xl mb-4 shadow-lg group h-auto sm:h-auto md:h-[75vh] lg:h-[80vh] ">
                <img
                    src={blog.imges}
                    alt={blog.title}
                    className="w-full h-auto object-center rounded-xl transition-transform duration-500 transform max-h-[78vh]"
                />
            </div>
            <div className="mb-3 md:mb-10">
                <div className="bg-[#07344d] rounded-2xl overflow-hidden shadow-lg flex flex-row p-2 md:p-3 items-center md:items-start">

                    <div className="w-[80px] sm:w-[100px] md:w-[200px] h-[80px] sm:h-[100px] md:h-auto flex-shrink-0">
                        <img
                            src={blog.imges}
                            alt={blog.title}
                            className="w-full h-full object-cover rounded-[10px] md:rounded-2xl"
                        />
                    </div>

                    <div className="flex-1 p-1 md:p-3 flex flex-col md:flex-row ml-1 md:ml-2 justify-between items-start md:items-center">

                        <div className="w-full md:max-w-[460px]">
                            <h2 className="text-[13px] text-base sm:text-lg md:text-2xl font-bold text-white mb-1">
                                {blog.title}
                            </h2>
                            <p className="text-[10px] sm:text-sm md:text-base text-[#A8D0E6] leading-relaxed mb-2">
                                {blog.overview.length > 150
                                    ? blog.overview.slice(0, 150) + "..."
                                    : blog.overview}
                            </p>
                        </div>

                        <Link
                            href={`/game/${blog.slug}`}
                            className="w-full sm:w-auto max-w-[180px] sm:max-w-[200px] px-4 sm:px-5 py-3 bg-gradient-to-r from-[#00D4D5] to-[#0090E8] hover:opacity-90 duration-300 rounded-2xl font-bold text-white text-center shadow-lg hover:scale-105 transition-transform flex items-center gap-2 mt-2 md:mt-0 h-[40px] md:h-[60px] justify-center"
                        >
                            <IoGameController className="text-[18px] sm:text-[22px]" />
                            Play Game
                        </Link>

                    </div>

                </div>
            </div>


            <div className="prose prose-invert max-w-full bg-[#0A2E42]/50 p-2 md:p-6 rounded-2xl">
                <div dangerouslySetInnerHTML={{ __html: blogHTML }} />
            </div>


        </div>
    );
};

export default BlogDetail;
