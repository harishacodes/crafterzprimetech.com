import { useMemo, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { listBlogPosts } from "@/lib/siteContentService";
import { useToast } from "@/hooks/use-toast";

const Blog = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const blogPosts = useMemo(() => listBlogPosts(), []);

  const handleSubscribe = () => {
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter a valid email address to subscribe.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Subscription Successful! 🎉",
      description: "Thank you for subscribing to our newsletter. Stay tuned for amazing tech updates!",
    });
    setEmail("");
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-20 md:pt-36 md:pb-24 bg-black text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-4">
              Insights & News
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-6">
              Our Blog.
            </h1>
            <p className="text-[#86868b] text-lg md:text-xl leading-relaxed">
              Stay updated with the latest trends in technology, design, and digital transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-card rounded-3xl border border-border overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="text-muted-foreground text-xs flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {post.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                    {post.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        <User className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <span className="text-xs font-medium text-foreground">{post.author}</span>
                    </div>
                    <Link to={`/blog/${post.id}`}>
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-accent hover:text-accent-foreground hover:bg-accent/10">
                        Read More <ArrowRight className="ml-1 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-3xl p-8 md:p-16 border border-border text-center max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Subscribe to our Newsletter
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Get the latest tech insights and industry news delivered straight to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <Button
                  onClick={handleSubscribe}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 px-8"
                >
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
