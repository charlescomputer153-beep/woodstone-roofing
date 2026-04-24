import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { getBlogPostBySlug, getRecentPosts } from "@/data/blogPosts";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  useEffect(() => {
    if (!post) { navigate("/blog", { replace: true }); }
    window.scrollTo(0, 0);
  }, [post, navigate]);

  if (!post) return null;
  const recentPosts = getRecentPosts(3, post.slug);
  const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BlogPosting", "headline": post.title, "description": post.meta_description, "image": { "@type": "ImageObject", "url": post.featured_image_url, "width": 1200, "height": 630 }, "author": { "@type": "Person", "name": post.author, "jobTitle": post.author_role }, "publisher": { "@type": "Organization", "name": "Woodstone Roofing", "url": "https://woodstonepac.com", "logo": { "@type": "ImageObject", "url": "https://woodstonepac.com/logo.png" } }, "datePublished": post.published_at, "dateModified": post.updated_at, "mainEntityOfPage": post.canonical_url, "url": post.canonical_url, "inLanguage": "en-US", "keywords": post.category, "articleSection": post.category },
      { "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://woodstonepac.com" }, { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://woodstonepac.com/blog" }, { "@type": "ListItem", "position": 3, "name": post.title, "item": post.canonical_url }] },
      ...(post.faqs && post.faqs.length > 0 ? [{ "@type": "FAQPage", "mainEntity": post.faqs.map(faq => ({ "@type": "Question", "name": faq.q, "acceptedAnswer": { "@type": "Answer", "text": faq.a } })) }] : []),
      { "@type": "LocalBusiness", "name": "Woodstone Roofing", "@id": "https://woodstonepac.com/#business", "url": "https://woodstonepac.com", "telephone": "+18447872260", "address": { "@type": "PostalAddress", "streetAddress": "921 Grand Central St", "addressLocality": "Clearwater", "addressRegion": "FL", "postalCode": "33756", "addressCountry": "US" }, "areaServed": ["Tampa Bay", "Hillsborough County", "Pasco County", "Pinellas County", "Hernando County"], "priceRange": "$$" }
    ]
  };

  return (
    <>
      <Helmet>
        <title>{post.meta_title}</title>
        <meta name="description" content={post.meta_description} />
        <link rel="canonical" href={post.canonical_url} />
        <meta property="og:title" content={post.meta_title} />
        <meta property="og:description" content={post.meta_description} />
        <meta property="og:image" content={post.featured_image_url} />
        <meta property="og:url" content={post.canonical_url} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Woodstone Roofing" />
        <meta property="article:published_time" content={post.published_at} />
        <meta property="article:modified_time" content={post.updated_at} />
        <meta property="article:author" content={post.author} />
        <meta property="article:section" content={post.category} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.meta_title} />
        <meta name="twitter:description" content={post.meta_description} />
        <meta name="twitter:image" content={post.featured_image_url} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className="min-h-screen bg-white">
        <nav className="max-w-4xl mx-auto px-4 pt-6 pb-2">
          <ol className="flex items-center gap-2 text-sm text-gray-500" aria-label="Breadcrumb">
            <li><Link to="/" className="hover:text-amber-700">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link to="/blog" className="hover:text-amber-700">Blog</Link></li>
            <li aria-hidden="true">›</li>
            <li className="text-gray-800 truncate max-w-xs">{post.title}</li>
          </ol>
        </nav>
        <div className="max-w-4xl mx-auto px-4 pt-4">
          <img src={post.featured_image_url} alt={post.title} className="w-full h-64 md:h-96 object-cover rounded-xl shadow" loading="eager" width={1200} height={630} />
        </div>
        <article className="max-w-4xl mx-auto px-4 py-10" itemScope itemType="https://schema.org/BlogPosting">
          <meta itemProp="image" content={post.featured_image_url} />
          <meta itemProp="datePublished" content={post.published_at} />
          <meta itemProp="dateModified" content={post.updated_at} />
          <meta itemProp="url" content={post.canonical_url} />
          <span className="inline-block text-xs font-semibold text-amber-600 uppercase tracking-widest mb-3">{post.category}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-6" itemProp="headline">{post.title}</h1>
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-200">
            <div className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">RS</div>
            <div>
              <p className="text-sm font-semibold text-gray-900" itemProp="author">{post.author}</p>
              <p className="text-xs text-gray-500">{post.author_role} &nbsp;·&nbsp;<time dateTime={post.published_at}>{formatDate(post.published_at)}</time></p>
            </div>
          </div>
          <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-amber-700 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900" itemProp="articleBody" dangerouslySetInnerHTML={{ __html: post.body_html }} />
          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-12 border-t border-gray-200 pt-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {post.faqs.map((faq, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          <div className="mt-12 bg-amber-700 rounded-xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-3">Get a Free Roof Inspection</h2>
            <p className="mb-6 text-amber-100">Serving Hillsborough, Pasco, Pinellas, Hernando, and Polk Counties. Licensed. Insured. No-pressure estimates.</p>
            <a href="tel:+18447872260" className="inline-block bg-white text-amber-700 font-bold px-8 py-3 rounded-lg hover:bg-amber-50 transition-colors">Call (844) 787-2260</a>
          </div>
        </article>
        {recentPosts.length > 0 && (
          <section className="max-w-4xl mx-auto px-4 pb-16">
            <h2 className="text-xl font-bold text-gray-900 mb-6 border-t border-gray-200 pt-10">More from the Blog</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentPosts.map((related) => (
                <Link key={related.slug} to={`/blog/${related.slug}`} className="group block bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <img src={related.featured_image_url} alt={related.title} className="w-full h-36 object-cover" loading="lazy" />
                  <div className="p-4">
                    <span className="text-xs text-amber-600 font-semibold">{related.category}</span>
                    <h3 className="text-sm font-bold text-gray-900 mt-1 group-hover:text-amber-700 transition-colors leading-snug line-clamp-2">{related.title}</h3>
                    <time className="text-xs text-gray-500 mt-2 block" dateTime={related.published_at}>{formatDate(related.published_at)}</time>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
};

export default BlogPost;