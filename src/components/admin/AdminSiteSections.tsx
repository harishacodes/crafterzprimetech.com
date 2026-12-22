import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Award,
  Briefcase,
  Edit3,
  FileText,
  Layers,
  Mail,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import {
  deleteBlogPost,
  deleteEnquiryItem,
  deletePortfolioProject,
  deleteServiceItem,
  deleteTeamMember,
  listAllEnquiries,
  listBlogPosts,
  listPortfolioProjects,
  listServices,
  listTeamMembers,
  saveBlogPost,
  savePortfolioProject,
  saveServiceItem,
  saveTeamMember,
  updateEnquiryStatus,
  type BlogPostItem,
  type EnquiryItem,
  type PortfolioProject,
  type ServiceItem,
  type TeamMember,
} from "@/lib/siteContentService";
import {
  readIssuedCertificates,
  revokeCertificateRecord,
  type IssuedCertificate,
} from "@/lib/certificateGenerator";
import { toast } from "sonner";

/* ---------------- PORTFOLIO CRUD ---------------- */
export function AdminPortfolioSection() {
  const [items, setItems] = useState<PortfolioProject[]>(() =>
    listPortfolioProjects()
  );
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web");
  const [description, setDescription] = useState("");
  const [techText, setTechText] = useState("React, TypeScript");
  const [image, setImage] = useState("");
  const [link, setLink] = useState("");

  const openNew = () => {
    setEditingId(undefined);
    setTitle("");
    setCategory("Web");
    setDescription("");
    setTechText("React, TypeScript");
    setImage("");
    setLink("https://");
    setOpen(true);
  };

  const openEdit = (p: PortfolioProject) => {
    setEditingId(p.id);
    setTitle(p.title);
    setCategory(p.category);
    setDescription(p.description);
    setTechText(p.tech.join(", "));
    setImage(p.image);
    setLink(p.link);
    setOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const next = savePortfolioProject({
      id: editingId,
      title: title.trim(),
      category: category.trim() || "Web",
      description: description.trim(),
      tech: techText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      image:
        image.trim() ||
        "https://images.unsplash.com/photo-1460925895917-afbe65ae8364?auto=format&fit=crop&w=800&q=80",
      link: link.trim() || "#",
    });
    setItems(next);
    setOpen(false);
    toast.success(editingId ? "Project updated!" : "Project created!");
  };

  const handleDelete = (id: string) => {
    setItems(deletePortfolioProject(id));
    toast.success("Project deleted.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-accent" />
            Portfolio Projects ({items.length})
          </h2>
          <p className="text-sm text-muted-foreground">
            Create, edit, or delete featured projects on the Portfolio page.
          </p>
        </div>
        <Button
          onClick={openNew}
          className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((proj) => (
          <div
            key={proj.id}
            className="p-5 rounded-2xl bg-card border border-border flex flex-col justify-between gap-4"
          >
            <div className="flex gap-4 items-start">
              <img
                src={proj.image}
                alt={proj.title}
                className="w-20 h-16 rounded-xl object-cover border border-border flex-shrink-0"
              />
              <div className="min-w-0">
                <span className="text-xs font-semibold text-lavender">
                  {proj.category}
                </span>
                <h3 className="font-display font-bold text-foreground truncate">
                  {proj.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                  {proj.description}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button
                size="sm"
                onClick={() => openEdit(proj)}
                className="bg-lavender text-charcoal hover:bg-lavender/90 font-semibold"
              >
                <Edit3 className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => handleDelete(proj.id)}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border-border max-w-xl">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Project" : "Add Portfolio Project"}
            </DialogTitle>
            <DialogDescription>
              Updates reflect immediately on the public Portfolio page.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                placeholder="Project Title *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="bg-background"
              />
              <Input
                placeholder="Category (Web, Mobile, Cloud)"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="bg-background"
              />
            </div>
            <Textarea
              rows={3}
              placeholder="Description *"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="bg-background"
            />
            <Input
              placeholder="Tech stack (comma separated: React, Node.js)"
              value={techText}
              onChange={(e) => setTechText(e.target.value)}
              className="bg-background"
            />
            <Input
              placeholder="Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="bg-background"
            />
            <Input
              placeholder="Live Project URL"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="bg-background"
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-accent text-accent-foreground font-semibold"
              >
                Save Project
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ---------------- SERVICES CRUD ---------------- */
export function AdminServicesSection() {
  const [items, setItems] = useState<ServiceItem[]>(() => listServices());
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [featuresText, setFeaturesText] = useState("");

  const openNew = () => {
    setEditingId(undefined);
    setTitle("");
    setDescription("");
    setImage("");
    setFeaturesText("Custom Architecture, Performance Optimization");
    setOpen(true);
  };

  const openEdit = (srv: ServiceItem) => {
    setEditingId(srv.id);
    setTitle(srv.title);
    setDescription(srv.description);
    setImage(srv.image);
    setFeaturesText(srv.features.join("\n"));
    setOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const next = saveServiceItem({
      id: editingId,
      title: title.trim(),
      description: description.trim(),
      image:
        image.trim() ||
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      features: featuresText
        .split(/\n|,/)
        .map((f) => f.trim())
        .filter(Boolean),
    });
    setItems(next);
    setOpen(false);
    toast.success(editingId ? "Service updated!" : "Service created!");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <Layers className="w-5 h-5 text-lavender" />
            Services ({items.length})
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage services listed on the Services page.
          </p>
        </div>
        <Button
          onClick={openNew}
          className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Service
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((srv) => (
          <div
            key={srv.id}
            className="p-5 rounded-2xl bg-card border border-border flex flex-col justify-between gap-4"
          >
            <div>
              <h3 className="font-display font-bold text-foreground">
                {srv.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {srv.description}
              </p>
              <p className="text-xs text-accent mt-2">
                {srv.features.length} features
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <Button
                size="sm"
                onClick={() => openEdit(srv)}
                className="bg-lavender text-charcoal hover:bg-lavender/90 font-semibold"
              >
                <Edit3 className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => {
                  setItems(deleteServiceItem(srv.id));
                  toast.success("Service deleted.");
                }}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border-border max-w-xl">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Service" : "Add New Service"}
            </DialogTitle>
            <DialogDescription>
              Configure service title, description, image, and key features.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <Input
              placeholder="Service Title *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="bg-background"
            />
            <Textarea
              rows={2}
              placeholder="Service Description *"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="bg-background"
            />
            <Input
              placeholder="Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="bg-background"
            />
            <Textarea
              rows={4}
              placeholder="Features (one per line)"
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className="bg-background"
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-accent text-accent-foreground font-semibold"
              >
                Save Service
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ---------------- TEAM CRUD ---------------- */
export function AdminTeamSection() {
  const [items, setItems] = useState<TeamMember[]>(() => listTeamMembers());
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [bio, setBio] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const openNew = () => {
    setEditingId(undefined);
    setName("");
    setRole("");
    setBio("");
    setImageUrl("");
    setOpen(true);
  };

  const openEdit = (m: TeamMember) => {
    setEditingId(m.id);
    setName(m.name);
    setRole(m.role);
    setBio(m.bio);
    setImageUrl(m.imageUrl || "");
    setOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const next = saveTeamMember({
      id: editingId,
      name: name.trim(),
      role: role.trim(),
      bio: bio.trim(),
      imageUrl: imageUrl.trim() || undefined,
    });
    setItems(next);
    setOpen(false);
    toast.success(editingId ? "Member updated!" : "Team member added!");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-accent" />
            Team Members ({items.length})
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage team profiles displayed on the Team page.
          </p>
        </div>
        <Button
          onClick={openNew}
          className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Member
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((m) => (
          <div
            key={m.id}
            className="p-5 rounded-2xl bg-card border border-border flex items-center justify-between gap-4"
          >
            <div>
              <h3 className="font-display font-bold text-foreground">
                {m.name}
              </h3>
              <p className="text-xs text-accent font-semibold">{m.role}</p>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                {m.bio}
              </p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Button
                size="sm"
                onClick={() => openEdit(m)}
                className="bg-lavender text-charcoal hover:bg-lavender/90 font-semibold"
              >
                <Edit3 className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => {
                  setItems(deleteTeamMember(m.id));
                  toast.success("Member removed.");
                }}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border-border max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Team Member" : "Add Team Member"}
            </DialogTitle>
            <DialogDescription>
              Add or update member details for the Team page.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <Input
              placeholder="Full Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-background"
            />
            <Input
              placeholder="Role (e.g. Full Stack Developer) *"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              className="bg-background"
            />
            <Textarea
              rows={3}
              placeholder="Short Bio *"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              required
              className="bg-background"
            />
            <Input
              placeholder="Avatar Image URL (optional)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="bg-background"
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-accent text-accent-foreground font-semibold"
              >
                Save Member
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ---------------- BLOG CRUD ---------------- */
export function AdminBlogSection() {
  const [items, setItems] = useState<BlogPostItem[]>(() => listBlogPosts());
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Technology");
  const [author, setAuthor] = useState("Harish");
  const [date, setDate] = useState("Dec 06, 2026");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");

  const openNew = () => {
    setEditingId(undefined);
    setTitle("");
    setCategory("Technology");
    setAuthor("Harish");
    setDate(
      new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    );
    setDescription("");
    setImage("");
    setContent("");
    setOpen(true);
  };

  const openEdit = (post: BlogPostItem) => {
    setEditingId(post.id);
    setTitle(post.title);
    setCategory(post.category);
    setAuthor(post.author);
    setDate(post.date);
    setDescription(post.description);
    setImage(post.image);
    setContent(post.content);
    setOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const next = saveBlogPost({
      id: editingId,
      title: title.trim(),
      category: category.trim() || "Technology",
      author: author.trim() || "Crafterz Prime",
      date: date.trim(),
      description: description.trim(),
      image:
        image.trim() ||
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      content: content.trim() || `<p>${description.trim()}</p>`,
    });
    setItems(next);
    setOpen(false);
    toast.success(editingId ? "Blog post updated!" : "Blog post published!");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <FileText className="w-5 h-5 text-lavender" />
            Blog Posts ({items.length})
          </h2>
          <p className="text-sm text-muted-foreground">
            Publish, edit, or delete articles on the Blog page.
          </p>
        </div>
        <Button
          onClick={openNew}
          className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Post
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((post) => (
          <div
            key={post.id}
            className="p-5 rounded-2xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <span className="text-xs font-semibold text-lavender">
                {post.category} · {post.date}
              </span>
              <h3 className="font-display font-bold text-foreground">
                {post.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                By {post.author}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={() => openEdit(post)}
                className="bg-lavender text-charcoal hover:bg-lavender/90 font-semibold"
              >
                <Edit3 className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => {
                  setItems(deleteBlogPost(post.id));
                  toast.success("Post deleted.");
                }}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border-border max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Blog Post" : "Create Blog Post"}
            </DialogTitle>
            <DialogDescription>
              Write or update articles shown on the Blog & Blog Detail pages.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <Input
              placeholder="Post Title *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="bg-background"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Input
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-background"
              />
              <Input
                placeholder="Author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="bg-background"
              />
              <Input
                placeholder="Date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-background"
              />
            </div>
            <Textarea
              rows={2}
              placeholder="Short Summary *"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="bg-background"
            />
            <Input
              placeholder="Cover Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="bg-background"
            />
            <Textarea
              rows={6}
              placeholder="Article Content (supports HTML or plain text)"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="bg-background"
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-accent text-accent-foreground font-semibold"
              >
                Save Post
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ---------------- ENQUIRIES & CERTIFICATES ---------------- */
export function AdminEnquiriesAndCertsSection() {
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [certs, setCerts] = useState<IssuedCertificate[]>(() =>
    readIssuedCertificates()
  );

  useEffect(() => {
    listAllEnquiries().then(setEnquiries);
  }, []);

  const handleStatusToggle = async (item: EnquiryItem) => {
    const nextStatus = item.status === "resolved" ? "pending" : "resolved";
    await updateEnquiryStatus(item.id, nextStatus);
    setEnquiries((prev) =>
      prev.map((e) => (e.id === item.id ? { ...e, status: nextStatus } : e))
    );
    toast.success(`Marked as ${nextStatus}.`);
  };

  const handleDeleteEnquiry = async (id: string) => {
    await deleteEnquiryItem(id);
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
    toast.success("Enquiry deleted.");
  };

  return (
    <div className="space-y-12">
      {/* Enquiries */}
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <Mail className="w-5 h-5 text-accent" />
            Contact & Project Enquiries ({enquiries.length})
          </h2>
          <p className="text-sm text-muted-foreground">
            Review incoming contact messages, mark resolved, or remove entries.
          </p>
        </div>

        {enquiries.length === 0 ? (
          <div className="p-8 rounded-2xl bg-card border border-border text-center text-muted-foreground text-sm">
            No enquiries recorded yet. Submissions from Contact & Enquiry pages appear here.
          </div>
        ) : (
          <div className="space-y-3">
            {enquiries.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-card border border-border flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                        item.status === "resolved"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-accent/15 text-accent"
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="text-xs text-lavender">
                      {item.service_interested || "General Inquiry"}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-foreground">
                    {item.subject}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {item.name} ({item.email})
                    {item.phone ? ` · ${item.phone}` : ""}
                  </p>
                  <p className="text-sm text-foreground/85 mt-2">
                    {item.message}
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusToggle(item)}
                  >
                    {item.status === "resolved" ? "Reopen" : "Mark Resolved"}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDeleteEnquiry(item.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Certificates */}
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <Award className="w-5 h-5 text-lavender" />
            Issued Certificates ({certs.length})
          </h2>
          <p className="text-sm text-muted-foreground">
            Certificates generated automatically when students complete 100% of a course.
          </p>
        </div>

        {certs.length === 0 ? (
          <div className="p-8 rounded-2xl bg-card border border-border text-center text-muted-foreground text-sm">
            No certificates issued yet.
          </div>
        ) : (
          <div className="space-y-3">
            {certs.map((cert) => (
              <div
                key={cert.certificateId}
                className="p-5 rounded-2xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs font-bold text-lavender">
                    {cert.certificateId} · {cert.courseTier.toUpperCase()}
                  </span>
                  <h3 className="font-display font-bold text-foreground">
                    {cert.studentName} — {cert.courseTitle}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Issued {new Date(cert.issuedAt).toLocaleDateString()}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    revokeCertificateRecord(cert.certificateId);
                    setCerts(readIssuedCertificates());
                    toast.success("Certificate record removed.");
                  }}
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Revoke
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
