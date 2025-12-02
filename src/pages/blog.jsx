import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";
import BlogCard from "../components/BlogCard";

const BlogPage = () => {
  // In einer erweiterten Version können Blogdaten aus Markdown-Dateien gelesen werden.
  const posts = [
    {
      title: "Fünf Gründe, warum Neubau Immobilien in Nordzypern für deutsche Anleger interessant sind",
      excerpt:
        "Immer mehr deutschsprachige Anlegerinnen und Anleger prüfen Nordzypern als Ergänzung ihres Immobilienportfolios. Fünf Gründe im Überblick.",
      href: "/blog/gruende-neubau-immobilien-nordzypern",
      date: "10. Januar 2025",
    },
  ];

  return (
    <>
      <SEO page="blog" />
      <div className="min-h-screen bg-[#0a142f] text-white">
        <Header />
        <main>
          <section className="border-b border-[#1a2a4f] bg-[#0a142f] py-12">
            <div className="mx-auto max-w-5xl px-4">
              <h1 className="text-3xl font-semibold text-white">
                Einblicke, Entwicklungen und Antworten rund um Nordzypern.
              </h1>
              <p className="mt-4 text-base text-[#f5f1e8] leading-relaxed">
                Im Blog und im FAQ-Bereich finden Sie Hintergründe zu Marktentwicklungen, Projekten und häufigen Fragen, die uns im Zusammenhang mit Neubau Immobilien in Nordzypern gestellt werden.
              </p>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {posts.map((post) => (
                  <BlogCard
                    key={post.href}
                    title={post.title}
                    excerpt={post.excerpt}
                    href={post.href}
                    date={post.date}
                  />
                ))}
              </div>
            </div>
          </section>
          <FAQ />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default BlogPage;
