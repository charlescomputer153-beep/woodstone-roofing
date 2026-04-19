# Woodstone Roofing — SEO Technical Spec

## Blog Canonical URL Format
`https://www.woodstoneroofing.com/blog/[slug]`

## Head Tags Required on Every Blog Post Page

```html
<!-- Canonical -->
<link rel="canonical" href="https://www.woodstoneroofing.com/blog/[slug]" />

<!-- Open Graph -->
<meta property="og:title" content="[meta_title]" />
<meta property="og:description" content="[meta_description]" />
<meta property="og:image" content="[featured_image_url]" />
<meta property="og:url" content="https://www.woodstoneroofing.com/blog/[slug]" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="Woodstone Roofing" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="[meta_title]" />
<meta name="twitter:description" content="[meta_description]" />
<meta name="twitter:image" content="[featured_image_url]" />

<!-- Standard SEO -->
<meta name="description" content="[meta_description]" />
<title>[meta_title]</title>
```

## Sitemap Structure (Dynamic)

The sitemap should be generated dynamically at `/sitemap.xml` and include:

1. Static pages: `/`, `/about`, `/contact`, `/roof-replacement`, `/roof-inspection`, `/storm-damage-roofing`, `/tile-roofing`, `/metal-roofing`, `/flat-roofing`, `/financing`
2. Blog posts: `/blog/[slug]` for every row in `blog_posts` where `status = 'published'`

Sitemap XML format per blog post:
```xml
<url>
  <loc>https://www.woodstoneroofing.com/blog/[slug]</loc>
  <lastmod>[published_at date in YYYY-MM-DD]</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.8</priority>
</url>
```

## robots.txt Location
File lives at `/public/robots.txt` in the Lovable project root.

## Blog Post Page Requirements (Lovable prompt)

Each blog post route `/blog/[slug]`:
- Fetches the matching row from `blog_posts` Supabase table by slug
- Renders `body_html` as raw HTML (`dangerouslySetInnerHTML` or equivalent)
- Injects `meta_title` into `<title>` tag
- Injects `meta_description`, canonical, OG, and Twitter tags into `<head>`
- Displays `featured_image_url` as hero image with alt text from `meta_title`
- Returns 404 if slug not found or status != 'published'

## Blog Index Page `/blog`
- Fetches all published posts ordered by `published_at DESC`
- Shows title, meta_description, featured_image_url, and link to full post
- Paginate at 10 posts per page if > 10 posts exist
