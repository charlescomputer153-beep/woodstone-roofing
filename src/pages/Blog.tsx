import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogPosts } from "@/data/blogPosts";

const Blog = () => {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  );

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <>
      <Helmet>
        <title>Roofing Blog | Tampa Bay Roofing Tips & News | Woodstone Roofing</title>
        <meta
          name="description"
          content="Expert roofing advice for Tampa Bay homeowners. Storm damage, roof replacement costs, insurance claims, and more from Woodstone Roofing."
        />
        <link rel="canonical" href="https://woodstonepac.com/blog" />
        <meta property="og:title" content="Roofing Blog | Woodstone Roofing" />
        <meta property="og:description" content="Expert roofing advice for Tampa Bay homeowners." />
        <meta property="og:url" content="https://woodstonepac.com/blog" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "Woodstone Roofing Blog",
          "description": "Expert roofing advice for Tampa Bay homeowners covering storm damage, insurance claims, roof replacement, and more.",
          "url": "https://woodstonepac.com/blog",
          "publisher": {
            "@type": "Organization",
            "name": "Woodstone Roofing",
            "url": "https://woodstonepac.com",
            "telephone": "+18447872260",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "921 Grand Central St",
              "addressLocality": "Clearwater",
              "addressRegion": "FL",
              "postalCode": "33756"
            }
          }
        })}</script>
      </Helmet>

      <div className="min-h-screen bg-white">
        <div className="bg-gray-900 py-16 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Roofing Tips & News</h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Expert roofing advice for Tampa Bay homeowners — storm prep, insurance claims, replacement costs, and more.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedPosts.map((post) => (
              <article key={post.slug} className="flex flex-col bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <Link to={`/blog/${post.slug}`} className="block">
                  <img
                    src={post.featured_image_url}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                    loading="lazy"
                  />
                </Link>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-2">
                    {post.category}
                  </span>
                  <Link to={`/blog/${post.slug}`}>
                    <h2 className="text-lg font-bold text-gray-900 mb-2 hover:text-amber-700 transition-colors leading-snug">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-gray-600 text-sm flex-1 mb-4 line-clamp-3">
                    {post.meta_description}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-xs font-semibold text-gray-800">{post.author}</p>
                      <p className="text-xs text-gray-500">{post.author_role}</p>
                    </div>
                    <time className="text-xs text-gray-500" dateTime={post.published_at}>
                      {formatDate(post.published_at)}
                    </time>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;