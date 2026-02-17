import { useState, useRef, useCallback, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ArrowLeft,
  FileText,
  Eye,
  EyeOff,
  Search,
  BarChart3,
  Globe,
  Clock,
  Upload,
  X,
  ExternalLink,
  ChevronDown,
  Layers,
  Copy,
} from "lucide-react";
import { apiRequest, queryClient, getQueryFn } from "@/lib/queryClient";
import { usePageTitle } from "@/hooks/use-page-title";
import { RichTextEditor } from "@/components/rich-text-editor";
import type { BlogPost } from "@shared/schema";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminDashboard() {
  usePageTitle("Admin Dashboard | Calculate Finance");
  const [, setLocation] = useLocation();
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [creating, setCreating] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "published" | "draft">("all");

  const { data: authData, isLoading: authLoading } = useQuery<{ authenticated: boolean } | null>({
    queryKey: ["/api/admin/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  const { data: posts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/admin/blog"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    enabled: !!authData?.authenticated,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/admin/blog/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/blog"] });
      queryClient.invalidateQueries({ queryKey: ["/api/blog"] });
    },
  });

  const handleLogout = async () => {
    await apiRequest("POST", "/api/admin/logout");
    setLocation("/admin/login");
  };

  const handleDuplicate = async (post: BlogPost) => {
    try {
      await apiRequest("POST", "/api/admin/blog", {
        title: `${post.title} (Copy)`,
        slug: `${post.slug}-copy-${Date.now()}`,
        excerpt: post.excerpt,
        content: post.content,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        coverImage: post.coverImage,
        category: post.category,
        tags: post.tags,
        published: false,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/blog"] });
    } catch (err) {
      console.error("Failed to duplicate:", err);
    }
  };

  useEffect(() => {
    if (!authLoading && !authData?.authenticated) {
      setLocation("/admin/login");
    }
  }, [authLoading, authData, setLocation]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!authData?.authenticated) {
    return null;
  }

  if (creating || editing) {
    return (
      <BlogEditor
        post={editing}
        onClose={() => {
          setCreating(false);
          setEditing(null);
        }}
      />
    );
  }

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.slug.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "published" && post.published) ||
      (filterStatus === "draft" && !post.published);
    return matchesSearch && matchesStatus;
  });

  const publishedCount = posts.filter((p) => p.published).length;
  const draftCount = posts.filter((p) => !p.published).length;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 z-50 bg-background">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary text-primary-foreground">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-none">Admin Dashboard</h1>
              <p className="text-xs text-muted-foreground">Calculate Finance</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setLocation("/")} data-testid="button-view-site">
              <Globe className="h-3.5 w-3.5 mr-1.5" /> View Site
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} data-testid="button-logout">
              <LogOut className="h-3.5 w-3.5 mr-1.5" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card data-testid="card-stat-total">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10 text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-stat-total">{posts.length}</p>
                <p className="text-xs text-muted-foreground">Total Posts</p>
              </div>
            </CardContent>
          </Card>
          <Card data-testid="card-stat-published">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-md bg-green-500/10 text-green-600 dark:text-green-400">
                <Eye className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-stat-published">{publishedCount}</p>
                <p className="text-xs text-muted-foreground">Published</p>
              </div>
            </CardContent>
          </Card>
          <Card data-testid="card-stat-drafts">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-md bg-yellow-500/10 text-yellow-600 dark:text-yellow-400">
                <EyeOff className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-stat-drafts">{draftCount}</p>
                <p className="text-xs text-muted-foreground">Drafts</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
                data-testid="input-search-posts"
              />
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
                data-testid="button-filter-all"
              >
                All
              </Button>
              <Button
                variant={filterStatus === "published" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("published")}
                data-testid="button-filter-published"
              >
                Published
              </Button>
              <Button
                variant={filterStatus === "draft" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("draft")}
                data-testid="button-filter-draft"
              >
                Drafts
              </Button>
            </div>
          </div>
          <Button onClick={() => setCreating(true)} data-testid="button-create-post">
            <Plus className="h-4 w-4 mr-1.5" /> New Post
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="animate-pulse flex items-center gap-4">
                    <div className="w-16 h-12 rounded-md bg-muted flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-1/2" />
                      <div className="h-3 bg-muted rounded w-1/3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground mb-1">
                {posts.length === 0 ? "No blog posts yet" : "No posts match your search"}
              </p>
              <p className="text-xs text-muted-foreground mb-4">
                {posts.length === 0
                  ? "Create your first blog post to get started."
                  : "Try a different search term or filter."}
              </p>
              {posts.length === 0 && (
                <Button onClick={() => setCreating(true)} data-testid="button-create-first-post">
                  <Plus className="h-4 w-4 mr-1" /> Create First Post
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {filteredPosts.map((post) => (
              <Card key={post.id} data-testid={`card-post-${post.id}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    {post.coverImage && (
                      <div className="hidden sm:block w-20 h-14 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                        <img
                          src={post.coverImage}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-medium text-sm truncate max-w-[300px]" data-testid={`text-post-title-${post.id}`}>
                          {post.title}
                        </h3>
                        <Badge variant={post.published ? "default" : "secondary"}>
                          {post.published ? "Published" : "Draft"}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mb-1">{post.excerpt}</p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(post.updatedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                        <span>/blog/{post.slug}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {post.published && (
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => window.open(`/blog/${post.slug}`, "_blank")}
                          title="View post"
                          data-testid={`button-view-${post.id}`}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDuplicate(post)}
                        title="Duplicate post"
                        data-testid={`button-duplicate-${post.id}`}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setEditing(post)}
                        data-testid={`button-edit-${post.id}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          if (confirm("Delete this post? This action cannot be undone.")) {
                            deleteMutation.mutate(post.id);
                          }
                        }}
                        data-testid={`button-delete-${post.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BlogEditor({ post, onClose }: { post: BlogPost | null; onClose: () => void }) {
  const [title, setTitle] = useState(post?.title || "");
  const [slug, setSlug] = useState(post?.slug || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [content, setContent] = useState(post?.content || "");
  const [metaTitle, setMetaTitle] = useState(post?.metaTitle || "");
  const [metaDescription, setMetaDescription] = useState(post?.metaDescription || "");
  const [coverImage, setCoverImage] = useState(post?.coverImage || "");
  const [category, setCategory] = useState(post?.category || "");
  const [tagsInput, setTagsInput] = useState((post?.tags || []).join(", "));
  const [published, setPublished] = useState(post?.published ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"editor" | "seo" | "preview">("editor");
  const [uploading, setUploading] = useState(false);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!post) setSlug(slugify(val));
    if (!metaTitle) setMetaTitle(val);
  };

  const handleCoverUpload = useCallback(async (file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append("image", file);
    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setCoverImage(data.url);
    } catch (err) {
      console.error("Cover upload failed:", err);
    } finally {
      setUploading(false);
    }
  }, []);

  const savePost = async (publishOverride?: boolean) => {
    setError("");
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    if (!slug.trim()) {
      setError("Slug is required");
      return;
    }
    setSaving(true);
    const isPublished = publishOverride !== undefined ? publishOverride : published;
    if (publishOverride !== undefined) setPublished(isPublished);
    try {
      const parsedTags = tagsInput
        .split(",")
        .map((t) => t.trim().toLowerCase().replace(/\s+/g, "-"))
        .filter(Boolean);
      const body = {
        title,
        slug,
        excerpt: excerpt || title,
        content,
        metaTitle: metaTitle || null,
        metaDescription: metaDescription || excerpt || title,
        coverImage: coverImage || null,
        category: category || null,
        tags: parsedTags.length > 0 ? parsedTags : null,
        published: isPublished,
      };
      if (post) {
        await apiRequest("PUT", `/api/admin/blog/${post.id}`, body);
      } else {
        await apiRequest("POST", "/api/admin/blog", body);
      }
      queryClient.invalidateQueries({ queryKey: ["/api/admin/blog"] });
      queryClient.invalidateQueries({ queryKey: ["/api/blog"] });
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleSave = () => savePost();
  const handleSaveWithStatus = (pub: boolean) => savePost(pub);

  const seoTitleDisplay = metaTitle || title || "Untitled Post";
  const seoDescDisplay = metaDescription || excerpt || "No description provided";
  const seoSlugDisplay = slug || "untitled";

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 z-50 bg-background">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-back">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Button>
            <span className="text-sm font-medium text-muted-foreground">
              {post ? "Edit Post" : "New Post"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 mr-2">
              <Label htmlFor="published-toggle" className="text-sm cursor-pointer flex items-center gap-1.5">
                {published ? (
                  <>
                    <Eye className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
                    <span className="text-xs text-green-600 dark:text-green-400 font-medium">Published</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    <span className="text-xs font-medium">Draft</span>
                  </>
                )}
              </Label>
              <Switch
                id="published-toggle"
                checked={published}
                onCheckedChange={setPublished}
                data-testid="switch-published"
              />
            </div>
            <Button variant="outline" size="sm" onClick={handleSave} disabled={saving} data-testid="button-save-draft">
              {saving ? "Saving..." : "Save Draft"}
            </Button>
            <Button
              size="sm"
              onClick={() => handleSaveWithStatus(true)}
              disabled={saving}
              data-testid="button-publish"
            >
              {saving ? "Publishing..." : post ? "Update" : "Publish"}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-4">
        {error && (
          <div className="mb-4 p-3 rounded-md bg-destructive/10 text-destructive text-sm flex items-center gap-2" data-testid="text-save-error">
            <X className="h-4 w-4 flex-shrink-0" />
            {error}
          </div>
        )}

        <div className="flex items-center gap-1 mb-4 border-b">
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "editor"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("editor")}
            data-testid="tab-editor"
          >
            Editor
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "seo"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("seo")}
            data-testid="tab-seo"
          >
            SEO & Meta
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "preview"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("preview")}
            data-testid="tab-preview"
          >
            Preview
          </button>
        </div>

        {activeTab === "editor" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="space-y-1.5">
                <Label>Title</Label>
                <Input
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Enter post title..."
                  className="text-lg font-medium"
                  data-testid="input-post-title"
                />
              </div>

              <div className="space-y-1.5">
                <Label>Slug</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">/blog/</span>
                  <Input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="post-url-slug"
                    className="flex-1"
                    data-testid="input-post-slug"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Content</Label>
                <RichTextEditor
                  content={content}
                  onChange={setContent}
                  placeholder="Start writing your blog post..."
                />
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm flex items-center gap-1.5">
                    <Upload className="h-3.5 w-3.5" />
                    Cover Image
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 space-y-3">
                  {coverImage ? (
                    <div className="relative group">
                      <img
                        src={coverImage}
                        alt="Cover"
                        className="w-full h-32 object-cover rounded-md"
                        data-testid="img-cover-preview"
                      />
                      <Button
                        size="icon"
                        variant="secondary"
                        className="absolute top-2 right-2"
                        onClick={() => setCoverImage("")}
                        data-testid="button-remove-cover"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <div
                      className="border-2 border-dashed rounded-md p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
                      onClick={() => coverInputRef.current?.click()}
                      data-testid="dropzone-cover"
                    >
                      <Upload className="h-6 w-6 text-muted-foreground mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">
                        {uploading ? "Uploading..." : "Click to upload cover image"}
                      </p>
                    </div>
                  )}
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleCoverUpload(file);
                    }}
                  />
                  <div className="space-y-1">
                    <Label className="text-xs">Or paste image URL</Label>
                    <Input
                      value={coverImage}
                      onChange={(e) => setCoverImage(e.target.value)}
                      placeholder="https://..."
                      className="text-xs"
                      data-testid="input-post-cover-url"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm">Excerpt</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <Textarea
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    rows={3}
                    placeholder="Brief summary of the post..."
                    data-testid="input-post-excerpt"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {excerpt.length}/160 characters
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm">Category & Tags</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 space-y-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Category</Label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      data-testid="select-post-category"
                    >
                      <option value="">Select category...</option>
                      <option value="Personal Finance">Personal Finance</option>
                      <option value="Investing">Investing</option>
                      <option value="Loans & Debt">Loans & Debt</option>
                      <option value="Mortgage & Real Estate">Mortgage & Real Estate</option>
                      <option value="Saving & Planning">Saving & Planning</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Tags</Label>
                    <Input
                      value={tagsInput}
                      onChange={(e) => setTagsInput(e.target.value)}
                      placeholder="budgeting, savings, investing"
                      className="text-xs"
                      data-testid="input-post-tags"
                    />
                    <p className="text-[10px] text-muted-foreground">Comma separated</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm">Post Info</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 space-y-2 text-xs text-muted-foreground">
                  {post && (
                    <>
                      <div className="flex justify-between">
                        <span>Created</span>
                        <span>
                          {new Date(post.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Updated</span>
                        <span>
                          {new Date(post.updatedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status</span>
                        <Badge variant={published ? "default" : "secondary"}>
                          {published ? "Published" : "Draft"}
                        </Badge>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between">
                    <span>Word Count</span>
                    <span>{content.replace(/<[^>]*>/g, "").split(/\s+/).filter(Boolean).length}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "seo" && (
          <div className="max-w-2xl space-y-6">
            <Card>
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <Search className="h-3.5 w-3.5" />
                  Search Engine Preview
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="p-4 rounded-md bg-muted/50 space-y-1">
                  <p className="text-blue-600 dark:text-blue-400 text-base font-medium truncate" data-testid="text-seo-title">
                    {seoTitleDisplay} | Calculate Finance
                  </p>
                  <p className="text-green-700 dark:text-green-500 text-xs truncate" data-testid="text-seo-url">
                    calculatefinance.com/blog/{seoSlugDisplay}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-2" data-testid="text-seo-desc">
                    {seoDescDisplay}
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Meta Title</Label>
                <Input
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder={title || "Enter meta title..."}
                  data-testid="input-post-meta-title"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Recommended: 50-60 characters</span>
                  <span className={metaTitle.length > 60 ? "text-destructive" : ""}>
                    {metaTitle.length}/60
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Meta Description</Label>
                <Textarea
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  rows={3}
                  placeholder="Enter meta description for search engines..."
                  data-testid="input-post-meta-desc"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Recommended: 150-160 characters</span>
                  <span className={metaDescription.length > 160 ? "text-destructive" : ""}>
                    {metaDescription.length}/160
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>URL Slug</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">/blog/</span>
                  <Input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="post-url-slug"
                    className="flex-1"
                    data-testid="input-post-seo-slug"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "preview" && (
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardContent className="p-6 md:p-8">
                {coverImage && (
                  <img
                    src={coverImage}
                    alt={title}
                    className="w-full h-auto rounded-md mb-6 object-cover max-h-96"
                    data-testid="img-preview-cover"
                  />
                )}
                <h1 className="text-2xl md:text-3xl font-bold mb-3" data-testid="text-preview-title">
                  {title || "Untitled Post"}
                </h1>
                <p className="text-sm text-muted-foreground mb-6" data-testid="text-preview-excerpt">
                  {excerpt}
                </p>
                <div
                  className="prose prose-sm sm:prose dark:prose-invert max-w-none [&>h2]:text-xl [&>h2]:font-semibold [&>h2]:mt-8 [&>h2]:mb-3 [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:mt-6 [&>h3]:mb-2 [&>p]:text-sm [&>p]:leading-relaxed [&>p]:text-muted-foreground [&>p]:mb-4 [&>ul]:text-sm [&>ul]:text-muted-foreground [&>ol]:text-sm [&>ol]:text-muted-foreground [&>li]:mb-1"
                  dangerouslySetInnerHTML={{ __html: content || "<p>No content yet...</p>" }}
                  data-testid="preview-content"
                />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
