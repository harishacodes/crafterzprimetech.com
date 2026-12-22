import { useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useParams, useNavigate, Link } from "react-router-dom";
import { listBlogPosts } from "@/lib/siteContentService";

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const posts = useMemo(() => listBlogPosts(), []);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <Layout>
        <div className="py-24 text-center">
          <h1 className="text-4xl font-bold">Post not found</h1>
          <Link to="/blog" className="text-accent underline mt-4 block">Back to Blog</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            className="mb-8 text-muted-foreground hover:text-accent gap-2"
            onClick={() => navigate("/blog")}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                {post.category}
              </span>
              <span className="text-muted-foreground text-sm flex items-center gap-1">
                <Calendar className="w-4 h-4" /> {post.date}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-8">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 mb-12 pb-8 border-b border-border">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <User className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{post.author}</p>
                <p className="text-sm text-muted-foreground">Author & Expert</p>
              </div>
            </div>

            <div className="aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>

            <div
              className="prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogDetail;
