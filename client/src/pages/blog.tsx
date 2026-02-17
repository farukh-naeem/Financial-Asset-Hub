import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Calendar, ArrowRight, Clock, Search, Tag, BookOpen, TrendingUp, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Layout } from "@/components/layout";
import { usePageTitle } from "@/hooks/use-page-title";
import type { BlogPost } from "@shared/schema";

function estimateReadingTime(content: string): number {
  const text = content.replace(/<[^>]*>/g, "").replace(/&[^;]+;/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 225));
}

function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const BLOG_CATEGORIES = [
  "All",
  "Personal Finance",
  "Investing",
  "Loans & Debt",
  "Mortgage & Real Estate",
  "Saving & Planning",
];

export default function BlogList() {
  usePageTitle(
    "Financial Blog | Calculate Finance",
    "Read expert articles about mortgages, investing, retirement planning, and personal finance tips."
  );

  const { data: posts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = useMemo(() => {
    let result = posts;
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }
    return result;
  }, [posts, searchQuery, activeCategory]);

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    posts.forEach((p) => p.tags?.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [posts]);

  return (
    <Layout>
      <div className="bg-background">
        <div className="border-b">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary uppercase tracking-wider">Financial Insights</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 tracking-tight" data-testid="text-blog-title">
              The Finance Blog
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl mb-8">
              Expert guides, tips, and strategies to help you make smarter financial decisions — from budgeting basics to advanced investing.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  data-testid="input-blog-search"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide border-b">
            {BLOG_CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveCategory(cat)}
                className="whitespace-nowrap"
                data-testid={`button-category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
          {isLoading ? (
            <div className="space-y-8">
              <Card>
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-2">
                    <div className="h-64 md:h-80 bg-muted animate-pulse rounded-t-md md:rounded-l-md md:rounded-tr-none" />
                    <div className="p-6 md:p-8 space-y-4">
                      <div className="h-4 bg-muted rounded w-24 animate-pulse" />
                      <div className="h-6 bg-muted rounded w-3/4 animate-pulse" />
                      <div className="h-4 bg-muted rounded w-full animate-pulse" />
                      <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-0">
                      <div className="h-44 bg-muted animate-pulse rounded-t-md" />
                      <div className="p-4 space-y-3">
                        <div className="h-4 bg-muted rounded w-20 animate-pulse" />
                        <div className="h-5 bg-muted rounded w-3/4 animate-pulse" />
                        <div className="h-3 bg-muted rounded w-full animate-pulse" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <Search className="h-7 w-7 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No articles found</h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto mb-4">
                {searchQuery
                  ? `No articles match "${searchQuery}". Try a different search term.`
                  : "No articles in this category yet. Check back soon."}
              </p>
              {(searchQuery || activeCategory !== "All") && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  data-testid="button-clear-filters"
                >
                  Clear filters
                </Button>
              )}
            </div>
          ) : (
            <>
              {featuredPost && (
                <section className="mb-10" data-testid="section-featured">
                  <div className="flex items-center gap-2 mb-5">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold uppercase tracking-wider text-primary">Featured Article</span>
                  </div>
                  <Link href={`/blog/${featuredPost.slug}`}>
                    <Card className="hover-elevate cursor-pointer overflow-visible" data-testid={`card-featured-${featuredPost.slug}`}>
                      <CardContent className="p-0">
                        <div className="grid md:grid-cols-2">
                          <div className="relative">
                            {featuredPost.coverImage ? (
                              <img
                                src={featuredPost.coverImage}
                                alt={featuredPost.title}
                                className="w-full h-56 md:h-full object-cover rounded-t-md md:rounded-l-md md:rounded-tr-none"
                                data-testid="img-featured-cover"
                              />
                            ) : (
                              <div className="w-full h-56 md:h-full bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-t-md md:rounded-l-md md:rounded-tr-none flex items-center justify-center">
                                <BookOpen className="h-16 w-16 text-primary/20" />
                              </div>
                            )}
                          </div>
                          <div className="p-6 md:p-8 flex flex-col justify-center">
                            <div className="flex items-center gap-2 mb-3 flex-wrap">
                              {featuredPost.category && (
                                <Badge variant="secondary" data-testid="badge-featured-category">
                                  {featuredPost.category}
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {estimateReadingTime(featuredPost.content)} min read
                              </span>
                            </div>
                            <h2 className="text-xl md:text-2xl font-bold mb-3 leading-tight" data-testid="text-featured-title">
                              {featuredPost.title}
                            </h2>
                            <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                              {featuredPost.excerpt}
                            </p>
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Calendar className="h-3.5 w-3.5" />
                                {formatDate(featuredPost.createdAt)}
                              </div>
                              <span className="text-sm font-medium text-primary flex items-center gap-1">
                                Read article <ArrowRight className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </section>
              )}

              {remainingPosts.length > 0 && (
                <section data-testid="section-articles">
                  <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
                    <h2 className="text-lg font-semibold">
                      {activeCategory === "All" ? "Latest Articles" : activeCategory}
                    </h2>
                    <span className="text-xs text-muted-foreground">
                      {filteredPosts.length} article{filteredPosts.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {remainingPosts.map((post) => (
                      <Link key={post.id} href={`/blog/${post.slug}`}>
                        <Card className="hover-elevate cursor-pointer h-full flex flex-col overflow-visible" data-testid={`card-blog-${post.slug}`}>
                          <CardContent className="p-0 flex flex-col flex-1">
                            <div className="relative">
                              {post.coverImage ? (
                                <img
                                  src={post.coverImage}
                                  alt={post.title}
                                  className="w-full h-44 object-cover rounded-t-md"
                                  data-testid={`img-cover-${post.slug}`}
                                />
                              ) : (
                                <div className="w-full h-44 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-t-md flex items-center justify-center">
                                  <BookOpen className="h-10 w-10 text-primary/20" />
                                </div>
                              )}
                            </div>
                            <div className="p-4 flex flex-col flex-1">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                {post.category && (
                                  <Badge variant="secondary" className="text-[10px]" data-testid={`badge-category-${post.slug}`}>
                                    {post.category}
                                  </Badge>
                                )}
                                <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                                  <Clock className="h-2.5 w-2.5" />
                                  {estimateReadingTime(post.content)} min
                                </span>
                              </div>
                              <h3 className="text-sm font-semibold mb-2 leading-snug line-clamp-2" data-testid={`text-title-${post.slug}`}>
                                {post.title}
                              </h3>
                              <p className="text-xs text-muted-foreground line-clamp-2 mb-3 flex-1 leading-relaxed">
                                {post.excerpt}
                              </p>
                              <div className="flex items-center justify-between gap-2 mt-auto">
                                <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {formatDate(post.createdAt)}
                                </span>
                                <span className="text-xs font-medium text-primary flex items-center gap-0.5">
                                  Read <ChevronRight className="h-3 w-3" />
                                </span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {allTags.length > 0 && (
                <section className="mt-12 pt-8 border-t" data-testid="section-tags">
                  <div className="flex items-center gap-2 mb-4">
                    <Tag className="h-4 w-4 text-muted-foreground" />
                    <h3 className="text-sm font-semibold">Popular Topics</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="cursor-pointer"
                        onClick={() => {
                          setSearchQuery(tag);
                          setActiveCategory("All");
                        }}
                        data-testid={`tag-${tag}`}
                      >
                        {tag.replace(/-/g, " ")}
                      </Badge>
                    ))}
                  </div>
                </section>
              )}

              <section className="mt-12 pt-8 border-t" data-testid="section-newsletter">
                <Card>
                  <CardContent className="p-6 md:p-8 text-center">
                    <h3 className="text-lg font-semibold mb-2">Stay Financially Informed</h3>
                    <p className="text-sm text-muted-foreground mb-4 max-w-lg mx-auto">
                      Explore our growing library of financial guides and calculators to make confident money decisions.
                    </p>
                    <Link href="/">
                      <Button data-testid="button-explore-calculators">
                        Explore Calculators <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </section>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
