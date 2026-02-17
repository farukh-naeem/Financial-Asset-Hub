import { useState, useEffect, useMemo, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import {
  Calendar, ChevronRight, ArrowLeft, Clock, BookOpen,
  Share2, Copy, Check, Tag, ArrowRight, Twitter, Linkedin, Facebook
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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
    month: "long",
    day: "numeric",
  });
}

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

function extractTOC(html: string): TOCItem[] {
  const matches = html.matchAll(/<h([23])[^>]*>(.*?)<\/h\1>/gi);
  const items: TOCItem[] = [];
  let index = 0;
  for (const match of matches) {
    const text = match[2].replace(/<[^>]*>/g, "").trim();
    if (text) {
      items.push({
        id: `heading-${index}`,
        text,
        level: parseInt(match[1]),
      });
      index++;
    }
  }
  return items;
}

function injectHeadingIds(html: string): string {
  let index = 0;
  return html.replace(/<h([23])([^>]*)>/gi, (match, level, attrs) => {
    const id = `heading-${index}`;
    index++;
    if (attrs.includes("id=")) return match;
    return `<h${level}${attrs} id="${id}">`;
  });
}

export default function BlogPostPage() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";
  const articleRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const { data: post, isLoading, error } = useQuery<BlogPost>({
    queryKey: ["/api/blog", slug],
    enabled: !!slug,
  });

  const { data: allPosts = [] } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  usePageTitle(
    post ? `${post.metaTitle || post.title} | Calculate Finance Blog` : "Blog | Calculate Finance",
    post?.metaDescription || post?.excerpt
  );

  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return;
      const el = articleRef.current;
      const rect = el.getBoundingClientRect();
      const totalHeight = el.scrollHeight;
      const visibleTop = Math.max(0, -rect.top);
      const progress = Math.min(100, Math.max(0, (visibleTop / (totalHeight - window.innerHeight)) * 100));
      setReadProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [post]);

  const tocItems = useMemo(() => (post ? extractTOC(post.content) : []), [post]);
  const processedContent = useMemo(() => (post ? injectHeadingIds(post.content) : ""), [post]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return allPosts
      .filter((p) => p.id !== post.id && p.category === post.category)
      .slice(0, 3);
  }, [post, allPosts]);

  const morePosts = useMemo(() => {
    if (!post) return [];
    if (relatedPosts.length >= 3) return relatedPosts;
    const ids = new Set([post.id, ...relatedPosts.map((p) => p.id)]);
    const extra = allPosts.filter((p) => !ids.has(p.id)).slice(0, 3 - relatedPosts.length);
    return [...relatedPosts, ...extra];
  }, [post, allPosts, relatedPosts]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareTitle = post?.title || "";

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-muted rounded w-48" />
            <div className="h-8 bg-muted rounded w-3/4" />
            <div className="flex gap-3">
              <div className="h-4 bg-muted rounded w-24" />
              <div className="h-4 bg-muted rounded w-20" />
            </div>
            <div className="h-72 bg-muted rounded-md" />
            <div className="space-y-3 mt-6">
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-3/4" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
            <BookOpen className="h-7 w-7 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-3">Post Not Found</h1>
          <p className="text-muted-foreground mb-6 text-sm">
            This blog post doesn't exist or has been removed.
          </p>
          <Link href="/blog">
            <Button variant="outline" data-testid="button-back-blog">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back to Blog
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const readingTime = estimateReadingTime(post.content);

  return (
    <Layout>
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-muted">
        <div
          className="h-full bg-primary transition-all duration-150 ease-out"
          style={{ width: `${readProgress}%` }}
          data-testid="reading-progress"
        />
      </div>

      <article className="bg-background" ref={articleRef}>
        <div className="border-b">
          <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
            <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-6 flex-wrap" data-testid="breadcrumb">
              <Link href="/" data-testid="link-breadcrumb-home">
                <span className="cursor-pointer hover:text-foreground transition-colors">Home</span>
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/blog" data-testid="link-breadcrumb-blog">
                <span className="cursor-pointer hover:text-foreground transition-colors">Blog</span>
              </Link>
              {post.category && (
                <>
                  <ChevronRight className="h-3.5 w-3.5" />
                  <span className="text-muted-foreground">{post.category}</span>
                </>
              )}
            </nav>

            <div className="flex items-center gap-2 mb-4 flex-wrap">
              {post.category && (
                <Badge variant="secondary" data-testid="badge-post-category">{post.category}</Badge>
              )}
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {readingTime} min read
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 tracking-tight leading-tight" data-testid="text-post-title">
              {post.title}
            </h1>

            <p className="text-muted-foreground text-base md:text-lg mb-5 max-w-3xl leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatDate(post.createdAt)}
                </span>
                {post.updatedAt && new Date(post.updatedAt).getTime() > new Date(post.createdAt).getTime() + 86400000 && (
                  <span className="text-xs">
                    Updated {formatDate(post.updatedAt)}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleCopyLink}
                  data-testid="button-copy-link"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="icon" variant="ghost" data-testid="button-share-twitter">
                    <Twitter className="h-4 w-4" />
                  </Button>
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="icon" variant="ghost" data-testid="button-share-linkedin">
                    <Linkedin className="h-4 w-4" />
                  </Button>
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="icon" variant="ghost" data-testid="button-share-facebook">
                    <Facebook className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>

        {post.coverImage && (
          <div className="max-w-4xl mx-auto px-4 md:px-6 -mb-4 mt-8">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-auto rounded-md object-cover max-h-[420px]"
              data-testid="img-post-cover"
            />
          </div>
        )}

        <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-10">
          <div className="flex gap-8">
            {tocItems.length > 2 && (
              <aside className="hidden lg:block w-56 shrink-0 sticky top-20 self-start" data-testid="toc-sidebar">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  In this article
                </div>
                <nav className="space-y-1.5">
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block text-xs leading-relaxed text-muted-foreground hover:text-foreground transition-colors ${
                        item.level === 3 ? "pl-3" : ""
                      }`}
                      data-testid={`toc-link-${item.id}`}
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </aside>
            )}

            <div className="flex-1 min-w-0">
              <div
                className="prose prose-sm sm:prose dark:prose-invert max-w-none
                  [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mt-10 [&>h2]:mb-4 [&>h2]:tracking-tight
                  [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:mt-7 [&>h3]:mb-3
                  [&>p]:text-sm [&>p]:leading-[1.8] [&>p]:text-muted-foreground [&>p]:mb-5
                  [&>ul]:text-sm [&>ul]:text-muted-foreground [&>ul]:mb-5 [&>ul]:leading-[1.8]
                  [&>ol]:text-sm [&>ol]:text-muted-foreground [&>ol]:mb-5 [&>ol]:leading-[1.8]
                  [&>li]:mb-1.5
                  [&>blockquote]:border-l-2 [&>blockquote]:border-primary/30 [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-muted-foreground
                  [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2
                  [&_img]:rounded-md [&_img]:my-6
                  [&_pre]:bg-muted [&_pre]:rounded-md [&_pre]:p-4 [&_pre]:overflow-x-auto
                  [&_code]:text-xs"
                dangerouslySetInnerHTML={{ __html: processedContent }}
                data-testid="blog-content"
              />

              {post.tags && post.tags.length > 0 && (
                <div className="mt-8 pt-6 border-t" data-testid="section-post-tags">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                    {post.tags.map((tag) => (
                      <Link key={tag} href={`/blog`}>
                        <Badge variant="outline" className="cursor-pointer text-xs" data-testid={`tag-${tag}`}>
                          {tag.replace(/-/g, " ")}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t flex items-center justify-between gap-4 flex-wrap">
                <Link href="/blog">
                  <Button variant="outline" data-testid="button-back-blog">
                    <ArrowLeft className="h-4 w-4 mr-1" /> All Articles
                  </Button>
                </Link>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-muted-foreground mr-1">Share:</span>
                  <Button size="icon" variant="ghost" onClick={handleCopyLink} data-testid="button-copy-link-bottom">
                    {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                  </Button>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="icon" variant="ghost"><Twitter className="h-4 w-4" /></Button>
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="icon" variant="ghost"><Linkedin className="h-4 w-4" /></Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {morePosts.length > 0 && (
          <div className="border-t bg-background">
            <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-12">
              <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                <h2 className="text-lg font-semibold">Related Articles</h2>
                <Link href="/blog">
                  <Button variant="ghost" size="sm" data-testid="button-view-all-articles">
                    View all <ArrowRight className="h-3.5 w-3.5 ml-1" />
                  </Button>
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {morePosts.map((rp) => (
                  <Link key={rp.id} href={`/blog/${rp.slug}`}>
                    <Card className="hover-elevate cursor-pointer h-full flex flex-col overflow-visible" data-testid={`card-related-${rp.slug}`}>
                      <CardContent className="p-0 flex flex-col flex-1">
                        {rp.coverImage ? (
                          <img
                            src={rp.coverImage}
                            alt={rp.title}
                            className="w-full h-36 object-cover rounded-t-md"
                          />
                        ) : (
                          <div className="w-full h-36 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-t-md flex items-center justify-center">
                            <BookOpen className="h-8 w-8 text-primary/20" />
                          </div>
                        )}
                        <div className="p-4 flex flex-col flex-1">
                          {rp.category && (
                            <Badge variant="secondary" className="w-fit text-[10px] mb-2">{rp.category}</Badge>
                          )}
                          <h3 className="text-sm font-semibold leading-snug line-clamp-2 mb-2">{rp.title}</h3>
                          <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-auto">
                            <span className="flex items-center gap-1">
                              <Clock className="h-2.5 w-2.5" />
                              {estimateReadingTime(rp.content)} min
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-2.5 w-2.5" />
                              {new Date(rp.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </article>
    </Layout>
  );
}
