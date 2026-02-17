import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Calendar, ChevronRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout";
import { HorizontalAd, InArticleAd, NativeAd, NativeAdGrid, StickyFooterAd, MultiplexAd, RelatedCalculatorsAd } from "@/components/adsense-ad";
import { usePageTitle } from "@/hooks/use-page-title";
import type { BlogPost } from "@shared/schema";

export default function BlogPostPage() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";

  const { data: post, isLoading, error } = useQuery<BlogPost>({
    queryKey: ["/api/blog", slug],
    enabled: !!slug,
  });

  usePageTitle(
    post ? `${post.title} | Calculate Finance Blog` : "Blog | Calculate Finance",
    post?.metaDescription
  );

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-3/4" />
            <div className="h-4 bg-muted rounded w-1/3" />
            <div className="h-64 bg-muted rounded" />
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 text-center">
          <h1 className="text-2xl font-bold mb-3">Post Not Found</h1>
          <p className="text-muted-foreground mb-6">This blog post doesn't exist or has been removed.</p>
          <Link href="/blog">
            <Button variant="outline" data-testid="button-back-blog">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back to Blog
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-5 flex-wrap">
          <Link href="/">
            <span className="cursor-pointer hover:text-foreground transition-colors">Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/blog">
            <span className="cursor-pointer hover:text-foreground transition-colors">Blog</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium truncate max-w-[200px]">{post.title}</span>
        </nav>

        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-3" data-testid="text-post-title">{post.title}</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </header>

        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-auto rounded-md mb-8 object-cover max-h-96"
          />
        )}

        <HorizontalAd />
        <NativeAd variant="sponsored" />

        <div
          className="prose prose-sm sm:prose dark:prose-invert max-w-none mb-8 [&>h2]:text-xl [&>h2]:font-semibold [&>h2]:mt-8 [&>h2]:mb-3 [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:mt-6 [&>h3]:mb-2 [&>p]:text-sm [&>p]:leading-relaxed [&>p]:text-muted-foreground [&>p]:mb-4 [&>ul]:text-sm [&>ul]:text-muted-foreground [&>ol]:text-sm [&>ol]:text-muted-foreground [&>li]:mb-1"
          dangerouslySetInnerHTML={{ __html: post.content }}
          data-testid="blog-content"
        />

        <InArticleAd />
        <NativeAdGrid count={3} />
        <MultiplexAd />

        <div className="border-t pt-6 mt-8">
          <Link href="/blog">
            <Button variant="outline" data-testid="button-back-blog">
              <ArrowLeft className="h-4 w-4 mr-1" /> All Articles
            </Button>
          </Link>
        </div>
        <StickyFooterAd />
      </article>
    </Layout>
  );
}
