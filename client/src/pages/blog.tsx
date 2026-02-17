import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { HorizontalAd, InArticleAd, NativeAd, NativeAdGrid, StickyFooterAd, InFeedAd } from "@/components/adsense-ad";
import { usePageTitle } from "@/hooks/use-page-title";
import type { BlogPost } from "@shared/schema";

export default function BlogList() {
  usePageTitle("Financial Blog | Calculate Finance", "Read expert articles about mortgages, investing, retirement planning, and personal finance tips.");

  const { data: posts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Financial Blog</h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl">
            Expert articles and guides on mortgages, investing, retirement planning, and personal finance.
          </p>
        </div>

        <HorizontalAd />

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-5">
                  <div className="animate-pulse space-y-3">
                    <div className="h-5 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-full" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-muted-foreground">No blog posts yet. Check back soon.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {posts.map((post, index) => (
              <div key={post.id}>
                <Link href={`/blog/${post.slug}`}>
                  <Card className="hover-elevate cursor-pointer" data-testid={`card-blog-${post.slug}`}>
                    <CardContent className="p-5">
                      {post.coverImage && (
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-40 object-cover rounded-md mb-3"
                        />
                      )}
                      <h2 className="text-lg font-semibold mb-1">{post.title}</h2>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {new Date(post.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </div>
                        <div className="flex items-center text-xs text-primary font-medium gap-1">
                          Read more <ArrowRight className="h-3 w-3" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
                {index === 2 && <HorizontalAd />}
                {index === 4 && <NativeAd variant="inline" />}
                {index === 6 && <InFeedAd />}
              </div>
            ))}
          </div>
        )}

        <HorizontalAd />
        <NativeAdGrid count={3} />
        <StickyFooterAd />
      </div>
    </Layout>
  );
}
