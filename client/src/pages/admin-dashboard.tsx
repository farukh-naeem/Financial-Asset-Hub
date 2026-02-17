import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Plus, Pencil, Trash2, LogOut, ArrowLeft, FileText, Eye, EyeOff } from "lucide-react";
import { apiRequest, queryClient, getQueryFn } from "@/lib/queryClient";
import { usePageTitle } from "@/hooks/use-page-title";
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
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/admin/blog"] }),
  });

  const handleLogout = async () => {
    await apiRequest("POST", "/api/admin/logout");
    setLocation("/admin/login");
  };

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><p className="text-muted-foreground">Loading...</p></div>;
  }

  if (!authData?.authenticated) {
    setLocation("/admin/login");
    return null;
  }

  if (creating || editing) {
    return (
      <BlogEditor
        post={editing}
        onClose={() => { setCreating(false); setEditing(null); }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 z-50 bg-background">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
          <h1 className="text-lg font-bold flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Blog Manager
          </h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setLocation("/")} data-testid="button-view-site">
              <Eye className="h-4 w-4 mr-1" /> View Site
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} data-testid="button-logout">
              <LogOut className="h-4 w-4 mr-1" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <div>
            <h2 className="text-xl font-semibold">Blog Posts</h2>
            <p className="text-sm text-muted-foreground">{posts.length} post{posts.length !== 1 ? "s" : ""}</p>
          </div>
          <Button onClick={() => setCreating(true)} data-testid="button-create-post">
            <Plus className="h-4 w-4 mr-1" /> New Post
          </Button>
        </div>

        {isLoading ? (
          <p className="text-muted-foreground text-center py-10">Loading posts...</p>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center">
              <FileText className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No blog posts yet. Create your first post.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {posts.map((post) => (
              <Card key={post.id} data-testid={`card-post-${post.id}`}>
                <CardContent className="p-4 flex items-center justify-between gap-4 flex-wrap">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="font-medium text-sm truncate">{post.title}</h3>
                      <Badge variant={post.published ? "default" : "secondary"}>
                        {post.published ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">/blog/{post.slug}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button size="icon" variant="ghost" onClick={() => setEditing(post)} data-testid={`button-edit-${post.id}`}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => {
                        if (confirm("Delete this post?")) deleteMutation.mutate(post.id);
                      }}
                      data-testid={`button-delete-${post.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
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
  const [metaDescription, setMetaDescription] = useState(post?.metaDescription || "");
  const [coverImage, setCoverImage] = useState(post?.coverImage || "");
  const [published, setPublished] = useState(post?.published ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!post) setSlug(slugify(val));
  };

  const handleSave = async () => {
    setError("");
    setSaving(true);
    try {
      const body = { title, slug, excerpt, content, metaDescription, coverImage: coverImage || null, published };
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

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 z-50 bg-background">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
          <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="published-toggle" className="text-sm">
                {published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Label>
              <Switch
                id="published-toggle"
                checked={published}
                onCheckedChange={setPublished}
                data-testid="switch-published"
              />
            </div>
            <Button onClick={handleSave} disabled={saving} data-testid="button-save-post">
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        {error && <p className="text-sm text-destructive" data-testid="text-save-error">{error}</p>}

        <div className="space-y-1.5">
          <Label>Title</Label>
          <Input value={title} onChange={(e) => handleTitleChange(e.target.value)} data-testid="input-post-title" />
        </div>

        <div className="space-y-1.5">
          <Label>Slug</Label>
          <Input value={slug} onChange={(e) => setSlug(e.target.value)} data-testid="input-post-slug" />
        </div>

        <div className="space-y-1.5">
          <Label>Excerpt</Label>
          <Textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} data-testid="input-post-excerpt" />
        </div>

        <div className="space-y-1.5">
          <Label>Meta Description</Label>
          <Input value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} data-testid="input-post-meta" />
        </div>

        <div className="space-y-1.5">
          <Label>Cover Image URL (optional)</Label>
          <Input value={coverImage} onChange={(e) => setCoverImage(e.target.value)} data-testid="input-post-cover" />
        </div>

        <div className="space-y-1.5">
          <Label>Content (HTML)</Label>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={20}
            className="font-mono text-sm"
            data-testid="input-post-content"
          />
        </div>
      </div>
    </div>
  );
}
